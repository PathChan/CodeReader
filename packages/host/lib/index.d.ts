/**
 * 读取指定工作区目录，并在该目录执行终端命令。不占用 /api，避免和 DSH RPC 冲突。
 */
import type { Context } from '@deepseek-ai/cordis';
export declare const name = "workspace-files-host";
export declare const inject: readonly ["webServer"];
export declare function apply(ctx: Context): void;
declare const _default: {
    name: string;
    inject: readonly ["webServer"];
    apply: typeof apply;
};
export default _default;
//# sourceMappingURL=index.d.ts.map