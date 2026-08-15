var __rewriteRelativeImportExtension = (this && this.__rewriteRelativeImportExtension) || function (path, preserveJsx) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
        return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m, tsx, d, ext, cm) {
            return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : (d + ext + "." + cm.toLowerCase() + "js");
        });
    }
    return path;
};
export const name = 'workspace-files-client';
export const inject = ['webServer'];
export function apply(ctx) {
    console.log('[workspace-files-client] Node plugin registered');
    const href = new URL('../../host/lib/index.js', import.meta.url).href;
    import(__rewriteRelativeImportExtension(href)).then((mod) => {
        mod.apply?.(ctx);
    }).catch((error) => {
        console.warn('[workspace-files-client] failed to load host routes', error);
    });
}
export default { name, inject, apply };
//# sourceMappingURL=index.js.map