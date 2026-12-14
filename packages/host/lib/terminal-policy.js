/**
 * 终端命令里的路径先还原成真实位置，再套用工作区边界。
 * 认出路径之后，才去查环境变量、~ 和盘符，不用正则扫命令名。
 */
import { homedir } from 'node:os';
import { isAbsolute, relative, resolve } from 'node:path';
const OUTSIDE = 'path is outside the workspace directory';
export function assertInsideWorkspace(root, target) {
    const rel = relative(root, target);
    // 跨盘符时 relative 会原样返回绝对路径，不会变成 ..
    if (rel.startsWith('..') || rel === '..' || isAbsolute(rel)) {
        throw new Error(OUTSIDE);
    }
}
export function assertTerminalCommandPaths(command, root) {
    const workspace = resolve(root);
    for (const token of splitCommand(command))
        inspectToken(token, workspace);
}
function inspectToken(token, root) {
    if (token.includes(' ') || token.includes('\t')) {
        for (const part of splitCommand(token))
            inspectToken(part, root);
        return;
    }
    const pathToken = candidatePath(token);
    if (pathToken == null)
        return;
    const expanded = expandUserPath(pathToken);
    const target = isAbsolute(expanded) ? resolve(expanded) : resolve(root, expanded);
    assertInsideWorkspace(root, target);
}
function candidatePath(token) {
    let value = stripRedirect(token);
    if (!value)
        return null;
    if (value.startsWith('-')) {
        const colon = value.indexOf(':');
        const eq = value.indexOf('=');
        const cut = colon > 0 && eq > 0 ? Math.min(colon, eq) : Math.max(colon, eq);
        if (cut <= 0)
            return null;
        value = value.slice(cut + 1);
    }
    return looksLikePath(value) ? value : null;
}
function looksLikePath(token) {
    if (token === '.' || token === '..' || token === '~')
        return true;
    if (token.startsWith('./') || token.startsWith('.\\'))
        return true;
    if (token.startsWith('~/') || token.startsWith('~\\'))
        return true;
    if (token.startsWith('../') || token.startsWith('..\\'))
        return true;
    if (token.includes('/') || token.includes('\\'))
        return true;
    return isDrivePrefix(token);
}
function isDrivePrefix(token) {
    if (token.length < 2 || token[1] !== ':')
        return false;
    const code = token.charCodeAt(0);
    return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}
function stripRedirect(token) {
    let i = 0;
    while (i < token.length && isDigit(token[i]))
        i += 1;
    if (i > 0 && i < token.length && (token[i] === '>' || token[i] === '<')) {
        while (i < token.length && (token[i] === '>' || token[i] === '<'))
            i += 1;
        return token.slice(i);
    }
    i = 0;
    while (i < token.length && (token[i] === '>' || token[i] === '<'))
        i += 1;
    return token.slice(i);
}
function expandUserPath(token) {
    let expanded = '';
    for (let i = 0; i < token.length; i += 1) {
        const ch = token[i];
        if (ch === '%') {
            const end = token.indexOf('%', i + 1);
            if (end <= i + 1) {
                expanded += ch;
                continue;
            }
            expanded += lookupEnv(token.slice(i + 1, end));
            i = end;
            continue;
        }
        if (ch === '$') {
            const envMark = token.slice(i + 1, i + 5).toLowerCase() === 'env:';
            if (envMark) {
                let j = i + 5;
                while (j < token.length && isNameChar(token[j]))
                    j += 1;
                if (j === i + 5) {
                    expanded += ch;
                    continue;
                }
                expanded += lookupEnv(token.slice(i + 5, j));
                i = j - 1;
                continue;
            }
            if (token[i + 1] === '{') {
                const end = token.indexOf('}', i + 2);
                if (end === -1) {
                    expanded += ch;
                    continue;
                }
                let name = token.slice(i + 2, end);
                if (name.slice(0, 4).toLowerCase() === 'env:')
                    name = name.slice(4);
                expanded += lookupEnv(name);
                i = end;
                continue;
            }
            let j = i + 1;
            while (j < token.length && isNameChar(token[j]))
                j += 1;
            if (j === i + 1) {
                expanded += ch;
                continue;
            }
            expanded += lookupEnv(token.slice(i + 1, j));
            i = j - 1;
            continue;
        }
        expanded += ch;
    }
    if (expanded === '~')
        return homedir();
    if (expanded.startsWith('~/') || expanded.startsWith('~\\'))
        return homedir() + expanded.slice(1);
    if (expanded.startsWith('~'))
        throw new Error(OUTSIDE);
    return expanded;
}
function lookupEnv(name) {
    const wanted = name.toLowerCase();
    for (const key of Object.keys(process.env)) {
        if (key.toLowerCase() !== wanted)
            continue;
        const value = process.env[key];
        if (value)
            return value;
    }
    if (wanted === 'home' || wanted === 'userprofile')
        return homedir();
    throw new Error(OUTSIDE);
}
function splitCommand(command) {
    const tokens = [];
    let current = '';
    let quote = '';
    for (const ch of command) {
        if (quote) {
            if (ch === quote)
                quote = '';
            else
                current += ch;
            continue;
        }
        if (ch === '"' || ch === "'") {
            quote = ch;
            continue;
        }
        if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
            if (current)
                tokens.push(current);
            current = '';
            continue;
        }
        current += ch;
    }
    if (current)
        tokens.push(current);
    return tokens;
}
function isNameChar(ch) {
    const code = ch.charCodeAt(0);
    return (code >= 48 && code <= 57) || (code >= 65 && code <= 90) || (code >= 97 && code <= 122) || ch === '_';
}
function isDigit(ch) {
    const code = ch.charCodeAt(0);
    return code >= 48 && code <= 57;
}
//# sourceMappingURL=terminal-policy.js.map