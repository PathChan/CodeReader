import type { Context } from '@deepseek-ai/cordis';
export type ApprovalCard = {
    id: string;
    toolName: string;
    reason: string;
    command: string;
    summary: string;
    cwd?: string;
    createdAt: number;
};
type ApprovalReq = {
    toolName: string;
    callId?: string;
    reason?: string;
    signal?: AbortSignal;
    agent?: {
        session?: {
            events?: Array<{
                type: string;
                data?: Record<string, unknown>;
            }>;
        };
    };
};
/** 把工具参数整理成手机悬浮窗可读的「命令 + 要做什么」。 */
export declare function describeApproval(req: ApprovalReq): Omit<ApprovalCard, 'id' | 'createdAt'>;
export declare function applyApprovalBridge(ctx: Context): void;
export {};
//# sourceMappingURL=approval-bridge.d.ts.map