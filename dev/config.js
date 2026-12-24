const fs = require("node:fs");
const path = require("node:path");
const ads = { android: { test: {}, production: {} }, ios: { test: {}, production: {} } };
const ID_PAID = "com.foxdebug.acode.lite";
const ID_FREE = "com.foxdebug.acodefree";
const BUILD_MODES = {
	d: "dev",
	dev: "dev",
	debug: "dev",
	p: "prod",
	prod: "prod",
	release: "prod",
};

module.exports = {
	getAppConfig,
	getWebBundlePath,
	getAdConfig,
	getRequestedMode,
};

function getRequestedMode(args) {
	const modes = args
		.filter((arg) => Object.hasOwn(BUILD_MODES, arg))
		.map((arg) => BUILD_MODES[arg]);
	return modes.includes("prod") ? "prod" : (modes[0] ?? null);
}

function getAdConfig() {
	return { appId: "", banner: "", interstitial: "", rewarded: "", appOpen: "" };
}

function getAppConfig(platform = process.env.ACODE_PLATFORM || "android") {
	const { androidPackageId, appleAppId } = JSON.parse(
		fs.readFileSync(path.resolve(__dirname, "../package.json"), "utf8"),
	);
	if (platform === "ios") return { variant: "free", targetId: appleAppId };
	if (![ID_PAID, ID_FREE].includes(androidPackageId)) {
		throw new Error(
			`Set package.json androidPackageId to ${ID_PAID} (paid) or ${ID_FREE} (free).`,
		);
	}
	return {
		variant: androidPackageId === ID_FREE ? "free" : "paid",
		targetId: androidPackageId,
	};
}

function getWebBundlePath(platform = process.env.ACODE_PLATFORM || "android") {
	return path.resolve(
		__dirname,
		"..",
		platform === "ios"
			? "platforms/ios/runner/bundle"
			: "platforms/android/app/src/main/assets/bundle",
	);
}
