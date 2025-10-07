const esbuild = require("esbuild");
const { sassPlugin } = require("esbuild-sass-plugin");
const browserSync = require("browser-sync").create();

const isWatch = process.argv.includes("--watch");
const isServe = process.argv.includes("--serve");

const buildOptions = {
	entryPoints: {
		"assets/js/app.min": "assets/js/source/app.js",
		style: "assets/scss/style.scss",
	},
	bundle: true,
	minify: true,
	sourcemap: !isWatch,
	outdir: "./",
	plugins: [
		sassPlugin({
			type: "css",
			loadPaths: ["node_modules"],
		}),
	],
	external: ["jquery"], // Assuming jQuery is loaded separately
	loader: {
		".js": "js",
		".scss": "css",
	},
	define: {
		"process.env.NODE_ENV": isWatch ? '"development"' : '"production"',
	},
};

async function build() {
	try {
		await esbuild.build(buildOptions);
		console.log("Build completed successfully");
	} catch (error) {
		console.error("Build failed:", error);
		process.exit(1);
	}
}

if (isServe) {
	browserSync.init({
		proxy: "http://bootstrap.ddev.site", // Update this to your local dev URL
		files: ["**/*.php", "assets/js/**/*.js", "assets/scss/**/*.scss"],
		open: false,
	});

	esbuild.context(buildOptions).then((ctx) => {
		ctx.watch();
		console.log("Watching for changes...");
	});
} else if (isWatch) {
	esbuild.context(buildOptions).then((ctx) => {
		ctx.watch();
		console.log("Watching for changes...");
	});
} else {
	build();
}
