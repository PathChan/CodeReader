import { exec, spawn } from 'node:child_process';
import { open, readdir, readFile, stat } from 'node:fs/promises';
import { isAbsolute, dirname, relative, resolve, sep } from 'node:path';
import { promisify } from 'node:util';
const execAsync = promisify(exec);
export const name = 'workspace-files-host';
export const inject = ['webServer'];
export function apply(ctx) {
    console.log('[workspace-files-host] Plugin loaded, routes on /dsh-files');
    ctx.effect(() => {
        const webServer = ctx.webServer;
        try {
            return webServer.register({
                kind: 'prefix',
                path: '/dsh-files',
                async handler(req, res) {
                    const url = new URL(req.url ?? '/', 'http://dsh.local');
                    const route = url.pathname.replace(/\/+$/, '');
                    if (route === '/dsh-files/tree' || route.endsWith('/tree')) {
                        await handleTree(req, res, url);
                        return;
                    }
                    if (route === '/dsh-files/write' || route.endsWith('/write') || route === '/dsh-files/save' || route.endsWith('/save')) {
                        await handleWrite(req, res);
                        return;
                    }
                    if (route === '/dsh-files/file' || route.endsWith('/file')) {
                        await handleFile(req, res);
                        return;
                    }
                    if (url.pathname === '/dsh-files/open-system') {
                        await handleOpenSystem(req, res);
                        return;
                    }
                    if (url.pathname === '/dsh-files/terminal') {
                        await handleTerminal(req, res, url);
                        return;
                    }
                    json(res, 404, { error: 'not_found' });
                },
            });
        }
        catch (error) {
            if (String(error?.message || error).includes('duplicate')) {
                console.log('[workspace-files-host] /dsh-files already registered');
                return () => { };
            }
            throw error;
        }
    }, 'workspace-files: routes');
}
function json(res, status, body) {
    res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(body));
}
async function readBody(req) {
    const chunks = [];
    for await (const chunk of req)
        chunks.push(Buffer.from(chunk));
    const text = Buffer.concat(chunks).toString('utf8');
    return text ? JSON.parse(text) : {};
}
function resolveWorkspacePath(rootInput, inputPath = '.') {
    const target = isAbsolute(inputPath)
        ? resolve(inputPath)
        : resolve(resolve(rootInput || process.cwd()), inputPath);
    if (rootInput) {
        const root = resolve(rootInput);
        const rel = relative(root, target);
        if (rel.startsWith('..') || rel === '..') {
            throw new Error('path is outside the workspace directory');
        }
        return { root, target };
    }
    return { root: dirname(target), target };
}
function openWithSystem(target) {
    return new Promise((done, fail) => {
        const child = process.platform === 'win32'
            ? spawn('cmd', ['/c', 'start', '', target], { detached: true, stdio: 'ignore', windowsHide: true })
            : process.platform === 'darwin'
                ? spawn('open', [target], { detached: true, stdio: 'ignore' })
                : spawn('xdg-open', [target], { detached: true, stdio: 'ignore' });
        child.on('error', fail);
        child.unref();
        done();
    });
}
async function handleOpenSystem(req, res) {
    if (req.method !== 'POST') {
        json(res, 405, { error: 'method_not_allowed' });
        return;
    }
    try {
        const payload = await readBody(req);
        if (typeof payload.path !== 'string' || !payload.path)
            throw new Error('path is required');
        const { target } = resolveWorkspacePath(typeof payload.root === 'string' ? payload.root : '', payload.path);
        await openWithSystem(target);
        json(res, 200, { opened: true });
    }
    catch (error) {
        json(res, 400, { error: error instanceof Error ? error.message : 'open_failed' });
    }
}
async function handleTree(req, res, url) {
    if (req.method !== 'GET' && req.method !== 'POST') {
        json(res, 405, { error: 'method_not_allowed' });
        return;
    }
    try {
        const payload = req.method === 'POST' ? await readBody(req) : {};
        const rootInput = String(payload.root ?? url.searchParams.get('root') ?? '');
        const pathInput = String(payload.path ?? url.searchParams.get('path') ?? '.');
        const { root, target } = resolveWorkspacePath(rootInput, pathInput);
        const names = await readdir(target);
        const files = [];
        for (const name of names) {
            if (name === '.' || name === '..')
                continue;
            const full = resolve(target, name);
            let isDirectory = false;
            try {
                isDirectory = (await stat(full)).isDirectory();
            }
            catch {
                continue;
            }
            files.push({
                name,
                path: relative(root, full).split(sep).join('/'),
                isDirectory,
            });
        }
        files.sort((left, right) => Number(right.isDirectory) - Number(left.isDirectory) || left.name.localeCompare(right.name));
        json(res, 200, {
            root,
            path: relative(root, target) === '' ? '.' : relative(root, target).split(sep).join('/'),
            files,
        });
    }
    catch (error) {
        json(res, 500, { error: error instanceof Error ? error.message : 'directory_read_failed' });
    }
}
async function handleFile(req, res) {
    if (req.method !== 'POST' && req.method !== 'GET') {
        json(res, 405, { error: 'method_not_allowed' });
        return;
    }
    try {
        const url = new URL(req.url ?? '/', 'http://dsh.local');
        const payload = req.method === 'POST' ? await readBody(req) : {};
        const pathValue = String(payload.path ?? url.searchParams.get('path') ?? '');
        const rootValue = String(payload.root ?? url.searchParams.get('root') ?? '');
        if (!pathValue)
            throw new Error('path is required');
        const { target } = resolveWorkspacePath(rootValue, pathValue);
        if (req.method === 'POST' && typeof payload.content === 'string') {
            await persistFile(target, payload.content);
            json(res, 200, { saved: true, path: target, bytes: Buffer.byteLength(payload.content) });
            return;
        }
        json(res, 200, { content: await readFile(target, 'utf8') });
    }
    catch (error) {
        json(res, 400, { error: error instanceof Error ? error.message : 'file_read_failed' });
    }
}
async function persistFile(target, content) {
    const handle = await open(target, 'w');
    try {
        await handle.writeFile(content, 'utf8');
        await handle.datasync();
    }
    finally {
        await handle.close();
    }
    const written = await readFile(target, 'utf8');
    if (written !== content)
        throw new Error('write_verify_failed');
    console.log(`[workspace-files-host] Wrote ${Buffer.byteLength(content)} bytes to ${target}`);
}
async function handleWrite(req, res) {
    if (req.method !== 'POST') {
        json(res, 405, { error: 'method_not_allowed' });
        return;
    }
    try {
        const payload = await readBody(req);
        if (typeof payload.path !== 'string' || !payload.path)
            throw new Error('path is required');
        if (typeof payload.content !== 'string')
            throw new Error('content is required');
        const { target } = resolveWorkspacePath(typeof payload.root === 'string' ? payload.root : '', payload.path);
        await persistFile(target, payload.content);
        json(res, 200, { saved: true, path: target, bytes: Buffer.byteLength(payload.content) });
    }
    catch (error) {
        json(res, 400, { error: error instanceof Error ? error.message : 'file_write_failed' });
    }
}
async function handleTerminal(req, res, url) {
    const rootInput = url.searchParams.get('root') || '';
    const shell = process.env.ComSpec || process.env.SHELL || 'shell';
    if (req.method === 'GET') {
        try {
            const { root } = resolveWorkspacePath(rootInput);
            json(res, 200, { connected: true, cwd: root, shell });
        }
        catch (error) {
            json(res, 400, { error: error instanceof Error ? error.message : 'invalid_workspace' });
        }
        return;
    }
    if (req.method !== 'POST') {
        json(res, 405, { error: 'method_not_allowed' });
        return;
    }
    try {
        const payload = await readBody(req);
        const command = typeof payload.command === 'string' ? payload.command.trim() : '';
        if (!command)
            throw new Error('command is required');
        const { root } = resolveWorkspacePath(typeof payload.root === 'string' ? payload.root : rootInput);
        try {
            const result = await execAsync(command, {
                cwd: root,
                timeout: 30_000,
                maxBuffer: 2_000_000,
                windowsHide: true,
            });
            json(res, 200, { connected: true, cwd: root, stdout: result.stdout, stderr: result.stderr, exitCode: 0 });
        }
        catch (error) {
            json(res, 200, {
                connected: true,
                cwd: root,
                stdout: String(error?.stdout ?? ''),
                stderr: String(error?.stderr || error?.message || 'command_failed'),
                exitCode: typeof error?.code === 'number' ? error.code : 1,
            });
        }
    }
    catch (error) {
        json(res, 400, { error: error instanceof Error ? error.message : 'terminal_failed' });
    }
}
export default { name, inject, apply };
//# sourceMappingURL=index.js.map