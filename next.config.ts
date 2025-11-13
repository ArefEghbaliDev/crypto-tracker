// @ts-check
import withSerwistInit from "@serwist/next";
import { NextConfig } from "next/dist/types";

// You may want to use a more robust revision to cache
// files more efficiently.
// A viable option is `git rev-parse HEAD`.
const revision = crypto.randomUUID();

const withSerwist = withSerwistInit({
	cacheOnNavigation: true,
	swSrc: "src/app/sw.ts",
	swDest: "public/sw.js",
	additionalPrecacheEntries: [{ url: "/~offline", revision }],
	exclude: [
		// https://github.com/shadowwalker/next-pwa/issues/424#issuecomment-1332258575
		({ asset }) => {
			// Add here any file that fails pre-caching
			const excludeList = [
				// Default Serwist https://serwist.pages.dev/docs/next/configuring/exclude
				/\.map$/,
				/^manifest.*\.js$/,
				/^server\//,
				/^(((app-)?build-manifest|react-loadable-manifest|dynamic-css-manifest)\.json)$/,
			];
			if (excludeList.some((r) => r.test(asset.name))) {
				return true;
			}
			return false;
		},
	],
});

const nextConfig: NextConfig = {
	reactCompiler: true,
	output: "standalone",
};

export default withSerwist(nextConfig);
