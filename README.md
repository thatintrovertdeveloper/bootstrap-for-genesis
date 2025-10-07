# Bootstrap for Genesis

## Introduction

Bootstrap for Genesis is a genesis child theme which integrates [Bootstrap](http://getbootstrap.com/). It uses esbuild to handle tasks, configuration and lint files.

The default branch is under development, use [v4](https://github.com/webdevsuperfast/bootstrap-for-genesis/tree/v4) branch to get the last stable release.

## Installation Instructions

1. Upload the Bootstrap for Genesis theme folder via FTP to your wp-content/themes/ directory. (The Genesis parent theme needs to be in the wp-content/themes/ directory as well.)
2. Go to your WordPress dashboard and select Appearance.
3. Activate the Bootstrap for Genesis theme.
4. Inside your WordPress dashboard, go to Genesis > Theme Settings and configure them to your liking.

## Building from Source

1. Install [Git](https://git-scm.com/).
2. Clone the repository to your local machine.
3. Install [Node](https://nodejs.org/en/).
4. Install [Yarn](https://yarnpkg.com) or [npm](https://www.npmjs.com/).
5. Run `npm install` to install dependencies through terminal/CLI program.
6. Update the proxy URL in `esbuild.config.js` to your local development URL (e.g. `http://bootstrap.test`).
7. Run `npm run build` to build assets, `npm run watch` to watch for changes, or `npm run serve` to start BrowserSync.

## Features

1. Bootstrap 5.3.3
2. Bootstrap components
   - Comment Form
   - Search Form
   - Jumbotron (now using utilities)
   - Navbar with Bootstrap 5 compatible navwalker
3. Sass
4. esbuild
5. Footer Widgets(modified to add bootstrap column classes based on the number of widget areas)
6. Additional Widget Areas
   - Home Featured(jumbotron)

## Todos

- [x] Integrate Genesis Theme Setup API
- [x] Integrate Genesis Configuration API
- [x] Integrate AMP Support
- [x] Gutenberg Support
- [x] Remove SmartMenus support or move to separate plugin
- [x] Remove TGM Plugin Activation Support
- [x] Use Git Submodule for WP Bootstrap Navwalker
- [x] Code cleanup and bug fixes
- [x] Upgrade to Bootstrap 5.3.3
- [x] Replace Gulp with esbuild
- [x] Migrate to vanilla JavaScript
- [x] Create custom Bootstrap 5 navwalker

## Notes

Use [SmartMenus for Bootstrap](https://github.com/webdevsuperfast/ra-smartmenus-bootstrap) for multi-level dropdown support or checkout the [v4](https://github.com/webdevsuperfast/bootstrap-for-genesis/tree/v4) branch.

## Credits

Without these projects, this theme wouldn't be where it is today.

- [Genesis Framework](http://my.studiopress.com/themes/genesis/)
- [Bootstrap](http://getbootstrap.com)
- [Sass](http://sass-lang.com/)
- [Gulp](http://gulpjs.com/)
- [WP Bootstrap Navwalker](https://github.com/wp-bootstrap/wp-bootstrap-navwalker) (Bootstrap 5 compatible version)
- [Bootstrap Genesis](https://github.com/salcode/bootstrap-genesis)
- [Bones for Genesis 2.0 with Bootstrap integration](https://github.com/jer0dh/bones-for-genesis-2-0-bootstrap)
