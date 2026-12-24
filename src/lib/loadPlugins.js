export const onPluginLoadCallback = Symbol("onPluginLoadCallback");
export const onPluginsLoadCompleteCallback = Symbol("onPluginsLoadCompleteCallback");
export const LOADED_PLUGINS = new Set();
export const BROKEN_PLUGINS = new Map();
export default async function loadPlugins() {}
export function isInitialPluginLoadComplete() { return true; }
export function waitForInitialPluginLoad() { return Promise.resolve(); }
export async function loadPluginWithTimeout() {}
