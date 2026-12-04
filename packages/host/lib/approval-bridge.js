/**
 * 局域网批准桥：拦截 DSH `approval/request`，把待批准命令推到手机，并与网页端并行等待决定。
 */
import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';
import { randomBytes, randomUUID } from 'node:crypto';
const DEFAULT_PORT = 18765;
const TOKEN_BYTES = 16;
function isLoopback(req) {
    const addr = String(req.socket.remoteAddress || '');
    return addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
}
function lanAddresses() {
    const found = [];
    for (const rows of Object.values(networkInterfaces())) {
        for (const row of rows ?? []) {
            if (row.internal || row.family !== 'IPv4' || !row.address)
                continue;
            found.push(row.address);
        }
    }
    return found;
}
function readToken(req, url) {
    const header = req.headers.authorization;
    if (typeof header === 'string' && header.toLowerCase().startsWith('bearer ')) {
        return header.slice(7).trim();
    }
    return String(url.searchParams.get('token') || '').trim();
}
function json(res, status, body, extra = {}) {
    res.writeHead(status, {
        'content-type': 'application/json; charset=utf-8',
        'access-control-allow-origin': '*',
        'access-control-allow-headers': 'authorization, content-type',
        'access-control-allow-methods': 'GET, POST, OPTIONS',
        ...extra,
    });
    res.end(JSON.stringify(body));
}
async function readBody(req) {
    const chunks = [];
    for await (const chunk of req)
        chunks.push(Buffer.from(chunk));
    const text = Buffer.concat(chunks).toString('utf8');
    return text ? JSON.parse(text) : {};
}
function parseArgs(raw) {
    if (raw && typeof raw === 'object')
        return raw;
    if (typeof raw !== 'string' || !raw.trim())
        return {};
    try {
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : {};
    }
    catch {
        return { raw };
    }
}
function lookupCall(req) {
    const events = req.agent?.session?.events ?? [];
    const callId = req.callId;
    for (let i = events.length - 1; i >= 0; i -= 1) {
        const event = events[i];
        if (event.type !== 'tool/call')
            continue;
        const data = event.data ?? {};
        if (callId && data.callId !== callId)
            continue;
        if (!callId && data.name !== req.toolName)
            continue;
        return {
            name: String(data.name || req.toolName),
            args: parseArgs(data.arguments),
        };
    }
    return { name: req.toolName, args: {} };
}
function textOf(value) {
    if (typeof value === 'string')
        return value;
    if (value == null)
        return '';
    try {
        return JSON.stringify(value, null, 2);
    }
    catch {
        return String(value);
    }
}
/** 把工具参数整理成手机悬浮窗可读的「命令 + 要做什么」。 */
export function describeApproval(req) {
    const { name, args } = lookupCall(req);
    const reason = String(req.reason || '').trim();
    const command = String(args.command ?? args.cmd ?? args.script ?? '').trim();
    const cwd = String(args.cwd ?? args.working_directory ?? '').trim() || undefined;
    const path = String(args.path ?? args.file_path ?? args.filePath ?? '').trim();
    const tool = name || req.toolName;
    if (command) {
        return {
            toolName: tool,
            reason,
            command,
            cwd,
            summary: reason || `在${cwd ? `目录 ${cwd} ` : ''}执行终端命令`,
        };
    }
    if (path && /write|edit|str_replace|apply_patch/i.test(tool)) {
        return {
            toolName: tool,
            reason,
            command: path,
            summary: reason || `修改文件：${path}`,
        };
    }
    if (path) {
        return {
            toolName: tool,
            reason,
            command: path,
            summary: reason || `操作文件：${path}`,
        };
    }
    const compact = textOf(args).slice(0, 2000);
    return {
        toolName: tool,
        reason,
        command: compact || tool,
        summary: reason || `需要批准工具调用：${tool}`,
    };
}
export function applyApprovalBridge(ctx) {
    const port = Number(process.env.DSH_APPROVE_PORT || DEFAULT_PORT);
    let token = randomBytes(TOKEN_BYTES).toString('hex');
    const pending = new Map();
    const streams = new Set();
    let server;
    const broadcast = (payload) => {
        const chunk = `data: ${JSON.stringify(payload)}\n\n`;
        for (const res of [...streams]) {
            try {
                res.write(chunk);
            }
            catch {
                streams.delete(res);
            }
        }
    };
    const settle = (id, outcome) => {
        const item = pending.get(id);
        if (!item || item.settled)
            return false;
        item.settled = true;
        pending.delete(id);
        item.resolve(outcome);
        broadcast({ type: 'resolved', id, outcome });
        return true;
    };
    const pairInfo = () => ({
        port,
        token,
        addresses: lanAddresses(),
        urls: lanAddresses().map((ip) => `http://${ip}:${port}`),
    });
    const authed = (req, url, res) => {
        if (readToken(req, url) !== token) {
            json(res, 401, { error: 'unauthorized' });
            return false;
        }
        return true;
    };
    ctx.effect(() => {
        server = createServer(async (req, res) => {
            const url = new URL(req.url ?? '/', 'http://dsh-approve.local');
            const route = url.pathname.replace(/\/+$/, '') || '/';
            if (req.method === 'OPTIONS') {
                json(res, 204, {});
                return;
            }
            try {
                if (route === '/health') {
                    json(res, 200, { ok: true, pending: pending.size });
                    return;
                }
                // 配对密钥只给本机设置页，避免局域网内未授权设备直接拉取。
                if (route === '/pair') {
                    if (!isLoopback(req)) {
                        json(res, 403, { error: 'pair_loopback_only' });
                        return;
                    }
                    if (req.method === 'POST') {
                        token = randomBytes(TOKEN_BYTES).toString('hex');
                    }
                    json(res, 200, pairInfo());
                    return;
                }
                if (route === '/pending') {
                    if (!authed(req, url, res))
                        return;
                    json(res, 200, { items: [...pending.values()].map((item) => item.card) });
                    return;
                }
                if (route === '/decide') {
                    if (!authed(req, url, res))
                        return;
                    if (req.method !== 'POST') {
                        json(res, 405, { error: 'method_not_allowed' });
                        return;
                    }
                    const body = await readBody(req);
                    const id = String(body.id || '');
                    const outcome = body.outcome === 'allowed-once' ? 'allowed-once' : 'rejected';
                    if (!id || !pending.has(id)) {
                        json(res, 404, { error: 'not_pending' });
                        return;
                    }
                    settle(id, outcome);
                    json(res, 200, { ok: true, id, outcome });
                    return;
                }
                if (route === '/events') {
                    if (!authed(req, url, res))
                        return;
                    res.writeHead(200, {
                        'content-type': 'text/event-stream; charset=utf-8',
                        'cache-control': 'no-cache, no-transform',
                        connection: 'keep-alive',
                        'access-control-allow-origin': '*',
                    });
                    res.write(`data: ${JSON.stringify({ type: 'hello', pending: [...pending.values()].map((item) => item.card) })}\n\n`);
                    streams.add(res);
                    const ping = setInterval(() => {
                        try {
                            res.write(': ping\n\n');
                        }
                        catch {
                            clearInterval(ping);
                        }
                    }, 15000);
                    req.on('close', () => {
                        clearInterval(ping);
                        streams.delete(res);
                    });
                    return;
                }
                json(res, 404, { error: 'not_found' });
            }
            catch (error) {
                json(res, 400, { error: error instanceof Error ? error.message : 'bad_request' });
            }
        });
        server.listen(port, '0.0.0.0', () => {
            console.log(`[workspace-files-host] LAN approve bridge on 0.0.0.0:${port}`);
        });
        server.on('error', (error) => {
            console.error('[workspace-files-host] LAN approve bridge failed:', error);
        });
        return () => {
            for (const res of streams)
                res.end();
            streams.clear();
            for (const id of [...pending.keys()])
                settle(id, 'cancelled');
            server?.close();
        };
    }, 'workspace-files: lan-approve');
    const onApproval = (req, next) => {
        if (req.signal?.aborted)
            return Promise.resolve('cancelled');
        const id = randomUUID();
        const card = {
            id,
            createdAt: Date.now(),
            ...describeApproval(req),
        };
        const phone = new Promise((resolve) => {
            const item = {
                card,
                settled: false,
                resolve: (outcome) => resolve(outcome),
            };
            pending.set(id, item);
            broadcast({ type: 'approval', ...card });
            const onAbort = () => settle(id, 'cancelled');
            req.signal?.addEventListener('abort', onAbort, { once: true });
        });
        // 与网页端并行：手机或电脑任一端先决定即可。
        return Promise.race([phone, Promise.resolve().then(next)]).then((outcome) => {
            if (pending.has(id))
                settle(id, outcome);
            return outcome;
        });
    };
    // 审批事件挂在 agent scope 上。无 tag 的 root 监听才能收到；prepend 才能赶在网页端把决定占掉之前并行等待。
    const root = ctx.root ?? ctx;
    const listen = root.on?.bind(root) ?? ctx.on?.bind(ctx);
    if (listen) {
        try {
            listen('approval/request', onApproval, { prepend: true, global: true });
        }
        catch {
            listen('approval/request', onApproval);
        }
    }
    ctx.inject(['webServer'], (webCtx) => {
        webCtx.effect(() => {
            const webServer = webCtx.webServer;
            try {
                return webServer.register({
                    kind: 'exact',
                    path: '/dsh-files/approve',
                    auth: 'required',
                    async handler(req, res) {
                        const url = new URL(req.url ?? '/', 'http://dsh.local');
                        if (!isLoopback(req) && readToken(req, url) !== token) {
                            json(res, 401, { error: 'unauthorized' });
                            return;
                        }
                        json(res, 200, {
                            port,
                            token: isLoopback(req) ? token : undefined,
                            addresses: lanAddresses(),
                            urls: lanAddresses().map((ip) => `http://${ip}:${port}`),
                        });
                    },
                });
            }
            catch (error) {
                if (String(error?.message || error).includes('duplicate'))
                    return () => { };
                throw error;
            }
        }, 'workspace-files: approve-info');
    });
}
//# sourceMappingURL=approval-bridge.js.map