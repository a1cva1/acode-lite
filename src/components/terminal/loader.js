export function getLoadedTerminalManager() { return null; }
export function loadTerminalManager() {
	return Promise.reject(new Error("Terminal is not included in Acode Lite"));
}
