## <small>1.0.5 (2026-12-03)</small>

* fix(security): restrict the local preview to loopback ([c2f3563](https://git.tokenet.de/opensource/codesafari/commit/c2f3563))

## <small>1.0.4 (2026-12-03)</small>

* ci: use the provisioned Node on the Forgejo runner ([e23cc2f](https://git.tokenet.de/opensource/codesafari/commit/e23cc2f))
* fix(security): update release npm and restore Node 18 installs ([2040eb9](https://git.tokenet.de/opensource/codesafari/commit/2040eb9))

## <small>1.0.3 (2026-12-02)</small>

* fix(security): contain local viewer asset reads ([95f4ed8](https://git.tokenet.de/opensource/codesafari/commit/95f4ed8))

## <small>1.0.2 (2026-12-02)</small>

* fix(security): harden CodeSafari parsing and dependencies ([0fda738](https://git.tokenet.de/opensource/codesafari/commit/0fda738))

## <small>1.0.1 (2026-07-22)</small>

* fix: publish on Node 22 with npm 11 and harden the Forgejo guard ([2d10b8f](https://git.tokenet.de/opensource/codesafari/commit/2d10b8f))

## 1.0.0 (2026-07-21)

* fix: releases ([bebaf3c](https://git.tokenet.de/opensource/codesafari/commit/bebaf3c))
* feat: add an authoring skill and a `codesafari insert` command ([1d78627](https://git.tokenet.de/opensource/codesafari/commit/1d78627))
* feat: add standalone documentation pages under .tour/docs ([8b81248](https://git.tokenet.de/opensource/codesafari/commit/8b81248))
* feat: credit code:safari on the landing page ([8f347d7](https://git.tokenet.de/opensource/codesafari/commit/8f347d7))
* feat: initial public release of @tobisk/codesafari ([af7ba83](https://git.tokenet.de/opensource/codesafari/commit/af7ba83))
* feat: keep generated output and secret files out of bundles ([3da661d](https://git.tokenet.de/opensource/codesafari/commit/3da661d))
* docs: link the live demo site in the README ([7335c11](https://git.tokenet.de/opensource/codesafari/commit/7335c11))
* ci: automate npm publish and GitHub Pages deploy via semantic-release ([5b4aac7](https://git.tokenet.de/opensource/codesafari/commit/5b4aac7))
* ci: let semantic-release own the npm publish (token-based, with provenance) ([b383302](https://git.tokenet.de/opensource/codesafari/commit/b383302))
* ci: only run GitHub workflows on GitHub, not the Forgejo origin ([380df11](https://git.tokenet.de/opensource/codesafari/commit/380df11))
* Add `npm run safari` to tour CodeSafari with CodeSafari ([60edbd7](https://git.tokenet.de/opensource/codesafari/commit/60edbd7))
* Add examples, e2e tests, screenshot tooling, and viewer refinements ([4a91b34](https://git.tokenet.de/opensource/codesafari/commit/4a91b34))
* Adopt Code Hike renderer, add self-hosted tour, rebrand to @kobisk/codesafari ([17ae957](https://git.tokenet.de/opensource/codesafari/commit/17ae957)), closes [#272822](https://git.tokenet.de/opensource/codesafari/issues/272822)
* Detail focus layering, fit-on-screen scroll, and an end-of-tour overview button ([762f38e](https://git.tokenet.de/opensource/codesafari/commit/762f38e))
* Detail sub-steps, editor tabs, and a richer file tree ([57a132a](https://git.tokenet.de/opensource/codesafari/commit/57a132a))
* Initial implementation of @codetour/local ([0ac6792](https://git.tokenet.de/opensource/codesafari/commit/0ac6792))
* Open the browser automatically when the dev server starts ([c31d8ac](https://git.tokenet.de/opensource/codesafari/commit/c31d8ac))
* Refactor long functions into focused, single-concern units ([fda75e9](https://git.tokenet.de/opensource/codesafari/commit/fda75e9))
* Scope callouts to sections, fix Rust highlighting, add glossary panel, full-width scroll ([54b8bc2](https://git.tokenet.de/opensource/codesafari/commit/54b8bc2))
* Two-region shell: togglable file tree + file references open on the left ([5d17aac](https://git.tokenet.de/opensource/codesafari/commit/5d17aac))
* Use commander for the CLI; make the file tree a real VS Code-like tree ([8716743](https://git.tokenet.de/opensource/codesafari/commit/8716743))
