## [2.3.0](https://github.com/marcmarine/western-signs/compare/v2.2.0...v2.3.0) (2026-12-27)

### Features

* Add decans to the zodiac API ([eb5c366](https://github.com/marcmarine/western-signs/commit/eb5c366fc6e321d90e8dee4aaa847f5c915cd1ee))
* Add rulers all to dignities ([7562692](https://github.com/marcmarine/western-signs/commit/75626927eb930141410ea729de012ebb55a58c6b))
* Add septile aspect symbols ([7a1c8bf](https://github.com/marcmarine/western-signs/commit/7a1c8bfbe95474c50f67eaecd9945dafdef88ddf))
* Add septile, bi-septile and tri-septile aspects ([c22cc81](https://github.com/marcmarine/western-signs/commit/c22cc815496d48aee233175444815750978aca54))

## [2.2.0](https://github.com/marcmarine/western-signs/compare/v2.1.0...v2.2.0) (2026-12-02)

### Features

* Add i18n.has and warn about missing languages ([010beba](https://github.com/marcmarine/western-signs/commit/010bebafa76f64a4d4f79b6bea1eb57afedec729))
* Add LANGUAGES and i18n.resolveLanguage ([fba692e](https://github.com/marcmarine/western-signs/commit/fba692eb67f8bd22bb33aec8955383fb804eda7e))

### Bug Fixes

* Ignore inherited keys in i18n.t ([bc7fc37](https://github.com/marcmarine/western-signs/commit/bc7fc37936a1d3ed66f9757bf39b83f9b063e328))

## [2.1.0](https://github.com/marcmarine/western-signs/compare/v2.0.0...v2.1.0) (2026-11-21)

### Features

* Add angle icons ([131c139](https://github.com/marcmarine/western-signs/commit/131c1390c57300f30b7809c91cd4ff6a47385d79))
* Add Brazilian Portuguese translations ([79b6291](https://github.com/marcmarine/western-signs/commit/79b6291c09f4b81a90751bf0197afb896867660b))
* Add chart angles ([734a721](https://github.com/marcmarine/western-signs/commit/734a721219dcec5351f1915fa82e3d03de609d23))
* Add French translations ([685e199](https://github.com/marcmarine/western-signs/commit/685e199e9de66be0c5ad39b71130a3d86ebb5b2d))
* Add German translations ([6f0a3b0](https://github.com/marcmarine/western-signs/commit/6f0a3b081bffae3b05c63cc5eeb694a2782a5f2d))
* Add Italian translations ([03c52eb](https://github.com/marcmarine/western-signs/commit/03c52eb3882fe4202968d5d26186c7862b9404e3))
* Sync icons from Astroicons ([4ebbf4e](https://github.com/marcmarine/western-signs/commit/4ebbf4e3a562daee1ee2e9f89275e26a54726348))

### Bug Fixes

* Check dictionaries for missing keys ([dfdbabe](https://github.com/marcmarine/western-signs/commit/dfdbabe8cfc10dd4530e0f12953b11161b5330e0))

## [2.0.0](https://github.com/marcmarine/western-signs/compare/v1.16.0...v2.0.0) (2026-11-01)

### ⚠ BREAKING CHANGES

* Rename getSymbol stroke options
* Keep ids in i18n.label()
* Return sun position as properties
* Describe houses by horizon and meridian
* Rename id types
* Remove setLanguage() in favor of locale()
* Return ids and translate with i18n.label()
* Rename sign fields and add ids
* Remove interpretive house data
* Remove sign start and end dates
* Remove deprecated functions

### Features

* Accept a local date and time zone ([2038102](https://github.com/marcmarine/western-signs/commit/20381024f36320405d0f22301fb2f1598a1f113b))
* Accept any string in get() ([dc81606](https://github.com/marcmarine/western-signs/commit/dc8160607370b5e2b4cf883aeac31d934d82a62f))
* Add aspects and houses.get() to zodiac ([562542a](https://github.com/marcmarine/western-signs/commit/562542a9afe247423a278fdc412c7d88a2506fd5))
* Add longitude range to signs ([a383ec7](https://github.com/marcmarine/western-signs/commit/a383ec71ae37ce99cea0c825fefecd4fc0c07963))
* Add minor aspects, glyphs and harmonics ([93d37fa](https://github.com/marcmarine/western-signs/commit/93d37faecad51741c6915f199fd1dbbff96b90f7))
* Add planet domicile and detriment ([c867ce1](https://github.com/marcmarine/western-signs/commit/c867ce189f291b7acab1840562cbf3f5c967340c))
* Add planet exaltation and fall ([359750f](https://github.com/marcmarine/western-signs/commit/359750fa748c4a98279a56808b4b3e8c51eeb485))
* Add zodiac.dignities() ([50a36f9](https://github.com/marcmarine/western-signs/commit/50a36f987f45c76f0add3a0a22c8eaf23a2974b2))
* Add zodiac.signs.at() and degree() ([aed267d](https://github.com/marcmarine/western-signs/commit/aed267d1bd8a5706767c6b6d1821cdd56dadd2d7))
* Describe houses by horizon and meridian ([f13e0d7](https://github.com/marcmarine/western-signs/commit/f13e0d70224bca7f1eb88db796244440869a7fe3))
* Keep ids in i18n.label() ([2de5ad6](https://github.com/marcmarine/western-signs/commit/2de5ad6f28dd9ae757bd56469011ed2a64c0df4e))
* Publish data as JSON ([2b9282a](https://github.com/marcmarine/western-signs/commit/2b9282a0799cf99a1829036ebec87910d90b1465))
* Remove deprecated functions ([9b060ff](https://github.com/marcmarine/western-signs/commit/9b060ff2542721325c29f463720754af6a7ad509))
* Remove interpretive house data ([d7dea21](https://github.com/marcmarine/western-signs/commit/d7dea21cb8adf479870305b8d7352fa1b773ef2b))
* Remove setLanguage() in favor of locale() ([898bead](https://github.com/marcmarine/western-signs/commit/898bead38f16c92f5699b82b693ce3b59755ef1f))
* Remove sign start and end dates ([368b54b](https://github.com/marcmarine/western-signs/commit/368b54be7ae34deddf4a6a191c2c3b2547c3ed6d))
* Rename getSymbol stroke options ([aa3f3a9](https://github.com/marcmarine/western-signs/commit/aa3f3a9574de96ef01d2b218cb8388d87fc42f5b))
* Rename id types ([7d5682b](https://github.com/marcmarine/western-signs/commit/7d5682b506e0abcd3aeb53e297fe84ec5f106007))
* Rename sign fields and add ids ([e77f427](https://github.com/marcmarine/western-signs/commit/e77f42795585c4ad2329f88ee67927c521038760))
* Return ids and translate with i18n.label() ([df6a292](https://github.com/marcmarine/western-signs/commit/df6a292df0951bd45494e4b01fdf45a50b052adf))
* Return sun position as properties ([32d4bd0](https://github.com/marcmarine/western-signs/commit/32d4bd023a559d49dd897f73b91c886720999eb2))

### Bug Fixes

* Build with Bun 1.4 ([0dbf9f4](https://github.com/marcmarine/western-signs/commit/0dbf9f4c8ed8b2220f9d4f093b52aba15f7e7566))

# [1.16.0](https://github.com/marcmarine/western-signs/compare/v1.15.0...v1.16.0) (2026-10-24)


### Features

* Accept a key in i18n.t() and deprecate the template form ([84bdb14](https://github.com/marcmarine/western-signs/commit/84bdb140561e33c6d48a3fde0f17d120108348ae))
* Add traditional ruler to signs and houses ([8884da4](https://github.com/marcmarine/western-signs/commit/8884da4aa6517e3e5da554c5fa7fd87558d23fe2))
* Compute sun position with Meeus' algorithm ([117ede1](https://github.com/marcmarine/western-signs/commit/117ede16376063659bb209ee79758beb28b9a92a))

# [1.15.0](https://github.com/marcmarine/western-signs/compare/v1.14.1...v1.15.0) (2026-10-08)


### Bug Fixes

* Return translated house keywords as arrays ([0c78048](https://github.com/marcmarine/western-signs/commit/0c78048831f85f13b133eb99becd07c557873339))


### Features

* Add date-based sun sign lookup to zodiac API ([964561e](https://github.com/marcmarine/western-signs/commit/964561eccaae89ac53242065e5a0d4ca8f7832f2))
* Add unified zodiac API with locale support ([d79c323](https://github.com/marcmarine/western-signs/commit/d79c3233215704e7b0dd2b503db7e8396ea24dbf))

## [1.14.1](https://github.com/marcmarine/western-signs/compare/v1.14.0...v1.14.1) (2026-09-25)


### Bug Fixes

* Rename astrology aspect assets ([9505801](https://github.com/marcmarine/western-signs/commit/9505801b189686f61e351d2130c69bcfb3908f21))
* Rename house identifiers to use kebab-case ([c5c82aa](https://github.com/marcmarine/western-signs/commit/c5c82aa7927cb1cec27e46a35061e18e9c28422f))
* Rename zodiac character constants ([29fb10f](https://github.com/marcmarine/western-signs/commit/29fb10fc0a7245eec967a27cb6a520ec6968b84b))
* Standardize aspect naming ([bfcaaf5](https://github.com/marcmarine/western-signs/commit/bfcaaf592673223f9b1dc07308a325cf5d31fc23))
* Use Signs type for zodiac sign fields ([fb89352](https://github.com/marcmarine/western-signs/commit/fb893529c6f88ae4269759a2507f203cf1a10822))

# [1.14.0](https://github.com/marcmarine/western-signs/compare/v1.13.6...v1.14.0) (2026-07-21)


### Bug Fixes

* Update conjunction icon path ([c1b61d9](https://github.com/marcmarine/western-signs/commit/c1b61d942723a5613bb0a500b5298a194f1d8b6c))
* Update opposition icon path ([3864c6f](https://github.com/marcmarine/western-signs/commit/3864c6f2f55f1e1ea3fa9bfbf93589fc4366eccb))
* Update quadrature icon path ([994c05f](https://github.com/marcmarine/western-signs/commit/994c05f3d21ea42a7a052f7d1b52b0e24b6b3661))
* Update scorpio icon path ([e0b7899](https://github.com/marcmarine/western-signs/commit/e0b78999c78401cde2e02862be019548b4399609))


### Features

* Support SVG data URL generation in browsers ([5669fe0](https://github.com/marcmarine/western-signs/commit/5669fe081cfe683ce293155eed1a67eddacbb896))

## [1.13.6](https://github.com/marcmarine/western-signs/compare/v1.13.5...v1.13.6) (2026-05-25)


### Bug Fixes

* Restore Bun bundler and pin pipeline version ([dcd3dbb](https://github.com/marcmarine/western-signs/commit/dcd3dbba5dcf00b7d5de335856928ae7b8f7c143))

## [1.13.5](https://github.com/marcmarine/western-signs/compare/v1.13.4...v1.13.5) (2026-05-25)


### Bug Fixes

* Replace bundler with Rolldown to fix CI builds ([df512d9](https://github.com/marcmarine/western-signs/commit/df512d956d0fd8de2af7e1ce69b4623f55f837f5))

## [1.13.4](https://github.com/marcmarine/western-signs/compare/v1.13.3...v1.13.4) (2026-05-25)


### Bug Fixes

* Add build failure handling ([ce2352c](https://github.com/marcmarine/western-signs/commit/ce2352cc17e2d562ce1954200458fff0dc3ecf65))
* Update build script to use import.meta.dir ([d4c29c9](https://github.com/marcmarine/western-signs/commit/d4c29c971cd58944695a3dfb6999906a96472bf8))

## [1.13.3](https://github.com/marcmarine/western-signs/compare/v1.13.2...v1.13.3) (2026-05-25)


### Bug Fixes

* **build:** Update Bun runtime for release builds ([3bcd349](https://github.com/marcmarine/western-signs/commit/3bcd349fa5ac05aa4d29421dbf335cbe137ce8fc))

## [1.13.2](https://github.com/marcmarine/western-signs/compare/v1.13.1...v1.13.2) (2026-05-25)


### Bug Fixes

* Add Language type to exports ([430c57d](https://github.com/marcmarine/western-signs/commit/430c57dfa87c6c4b415883edcfc7ad33905ed59d))
* Add TypeScript type definitions to exports ([e30a5e4](https://github.com/marcmarine/western-signs/commit/e30a5e4fbf711fc4382c035498985617033feb26))
* Update build configuration for optimized output ([906dcd9](https://github.com/marcmarine/western-signs/commit/906dcd9503fdf9729c752cfaa713a793035f130f))

## [1.13.1](https://github.com/marcmarine/western-signs/compare/v1.13.0...v1.13.1) (2026-05-25)


### Bug Fixes

* Relax typescript requirement to >=5.0.0 ([051e839](https://github.com/marcmarine/western-signs/commit/051e839ac2350708dc6bf1f2a84fdb9e161b12d5))

# [1.13.0](https://github.com/marcmarine/western-signs/compare/v1.12.2...v1.13.0) (2026-05-23)


### Bug Fixes

* Add missing Aspect type to exports ([8fa9b73](https://github.com/marcmarine/western-signs/commit/8fa9b7332bb1a391a5a3bbb5472e576ee26c5902))
* Remove missing zodiac export ([d44741c](https://github.com/marcmarine/western-signs/commit/d44741c7b55bd87c2784a95259b91e22881d8ac5))
* Reorder planets in constants ([bc38445](https://github.com/marcmarine/western-signs/commit/bc38445d4a446d10e9ccaedf823f0eb247574762))


### Features

* Add aspect data with type and quality metadata ([50e7a3c](https://github.com/marcmarine/western-signs/commit/50e7a3cfabce89bb6afb1c55293b79ecfbe3418c))
* **i18n:** Enable translations with explicit locale imports ([b305dbd](https://github.com/marcmarine/western-signs/commit/b305dbd0cc83750b485463b057a204aa1d961d97))
* **icons:** Improve symbol assets size and performance ([5729d16](https://github.com/marcmarine/western-signs/commit/5729d1676553afaf1432b61a70128758a08b9000))
* **icons:** Refactor symbol generation to use path data ([a5a3741](https://github.com/marcmarine/western-signs/commit/a5a374199a3ac56510d1316acb67b5c98b159d9f))


### Performance Improvements

* Reorganize data and split bundle into chunks ([f4d5198](https://github.com/marcmarine/western-signs/commit/f4d519879f9206ba5ac65477617eb44ca4ef364f))

## [1.12.2](https://github.com/marcmarine/western-signs/compare/v1.12.1...v1.12.2) (2026-04-06)


### Bug Fixes

* Update width without affecting stroke-width ([1af30f8](https://github.com/marcmarine/western-signs/commit/1af30f879f6069d3b531837fe5bc4ac08a02ec9e))

## [1.12.1](https://github.com/marcmarine/western-signs/compare/v1.12.0...v1.12.1) (2026-04-06)


### Bug Fixes

* Update type definitions and exports for symbol options ([5c0164d](https://github.com/marcmarine/western-signs/commit/5c0164dd029febdac178ad9474d663277c6595bc))

# [1.12.0](https://github.com/marcmarine/western-signs/compare/v1.11.1...v1.12.0) (2026-04-06)


### Features

* Add width and height options to symbol creation ([8196a1c](https://github.com/marcmarine/western-signs/commit/8196a1cda2653cd424007877dad02135c585c201))

## [1.11.1](https://github.com/marcmarine/western-signs/compare/v1.11.0...v1.11.1) (2025-08-29)


### Bug Fixes

* Add missing ascendant entry to dictionaries ([094cf73](https://github.com/marcmarine/western-signs/commit/094cf73bd4d9996d58a0f2464cf6eae7c7596ecf))

# [1.11.0](https://github.com/marcmarine/western-signs/compare/v1.10.1...v1.11.0) (2025-08-27)


### Bug Fixes

* Refactor houseKeywords to individual strings by key ([4b9ce5c](https://github.com/marcmarine/western-signs/commit/4b9ce5c739034f3808285c4db4310be22363fa6d))
* Update translations to use keyed titles ([09b97ea](https://github.com/marcmarine/western-signs/commit/09b97eaf3ec5aca5929b2dc4fa3a3582b7c113ff))


### Features

* Add ascendant symbol and update types and tests ([56d97c5](https://github.com/marcmarine/western-signs/commit/56d97c54a197e4341ccc92f807b162b541a7aace))
* Add house names into house data and dictionaries ([3da349c](https://github.com/marcmarine/western-signs/commit/3da349c7c4b776d2bc07fa45186726348cad162b))

## [1.10.1](https://github.com/marcmarine/western-signs/compare/v1.10.0...v1.10.1) (2025-08-10)


### Bug Fixes

* Use atob to decode base64 SVG strings ([3407f96](https://github.com/marcmarine/western-signs/commit/3407f96e6e98537504990ba7f29f256ba2a92172))

# [1.10.0](https://github.com/marcmarine/western-signs/compare/v1.9.0...v1.10.0) (2025-08-10)


### Bug Fixes

* Move __dirname inside getSymbol ([4082ad6](https://github.com/marcmarine/western-signs/commit/4082ad6ca761638c402f0cbb0350734c7da4bd0d))
* Set stroke-linejoin to miter in all SVG assets ([85a540b](https://github.com/marcmarine/western-signs/commit/85a540b70bbc121018a937672c03fef7ded7cbe7))
* Simplify gemini.svg path elements ([452f802](https://github.com/marcmarine/western-signs/commit/452f802f28f7e41f57668831ae1adf45d6575c20))


### Features

* Add build script to embed SVG symbols ([6c46da4](https://github.com/marcmarine/western-signs/commit/6c46da4265829a7638a44b62454d48136a93dd8f))
* Refactor getSymbol to support method chaining ([a5083f0](https://github.com/marcmarine/western-signs/commit/a5083f04cddb544a44a9deb7b8d80b8f1c7ac4e0))

# [1.9.0](https://github.com/marcmarine/western-signs/compare/v1.8.1...v1.9.0) (2025-08-02)


### Bug Fixes

* Set default language to English in i18n module ([2c1ae72](https://github.com/marcmarine/western-signs/commit/2c1ae72256852b6f8429007c98362272f344ecac))


### Features

* Add basic i18n support with language switching and tests ([0d6ac53](https://github.com/marcmarine/western-signs/commit/0d6ac5376833228c41c85222a5a95f348ee4c7fe))
* Refactor ASPECTS to use named keys and add translations ([828bdb1](https://github.com/marcmarine/western-signs/commit/828bdb15cf37b423d175756a503b2d0fb17fd4fc))

## [1.8.1](https://github.com/marcmarine/western-signs/compare/v1.8.0...v1.8.1) (2025-07-29)


### Bug Fixes

* Adjust sun SVG path formatting ([71f9898](https://github.com/marcmarine/western-signs/commit/71f989807f2d0c718d8998572f5bef1544c0d099))

# [1.8.0](https://github.com/marcmarine/western-signs/compare/v1.7.0...v1.8.0) (2025-07-29)


### Bug Fixes

* Allow numeric strokeWidth in SymbolOptions ([069e980](https://github.com/marcmarine/western-signs/commit/069e9809b60e625840881be14faf0e8b0458d216))
* Handle non-browser environments in getSymbol ([670cb0c](https://github.com/marcmarine/western-signs/commit/670cb0c6e0a5433ea62c27f81eb36e0775facf5a))
* Handle unknown planets gracefully in getPlanet ([a3840bd](https://github.com/marcmarine/western-signs/commit/a3840bda8c76be5b42ea3187d87d1661b164d5c0))
* Update glyph symbols in zodiac signs ([c6220f9](https://github.com/marcmarine/western-signs/commit/c6220f9fc4d5c3c21416084466e1759ed6652f61))
* Update SVG stroke color to use currentColor ([20cccbe](https://github.com/marcmarine/western-signs/commit/20cccbe4aef53923775d9551edd9e62554b8cc2b))


### Features

* Add getPlanet function with translation support ([56e8d4d](https://github.com/marcmarine/western-signs/commit/56e8d4d908179e73b9d7d7868fbc389d994094db))
* Add planets SVGs and update symbol tests ([67bc91a](https://github.com/marcmarine/western-signs/commit/67bc91a83eb7b3a73382e293b770fab8ac63f711))
* Add SVG assets for various aspects ([9c456a9](https://github.com/marcmarine/western-signs/commit/9c456a9967b5bc7b9e0fe3cd540df10fd78d935c))

# [1.7.0](https://github.com/marcmarine/western-signs/compare/v1.6.0...v1.7.0) (2025-07-27)


### Features

* Add planet details and translations ([5fd6f92](https://github.com/marcmarine/western-signs/commit/5fd6f92d9b2568d1f43a3f2790a291f4c47a99be))
* Add zodiac SVG assets and getSymbol utility ([04da156](https://github.com/marcmarine/western-signs/commit/04da156636674371c88e19e2597c6519a762bebc))

# [1.6.0](https://github.com/marcmarine/western-signs/compare/v1.5.0...v1.6.0) (2025-06-30)


### Features

* Add house details and translations ([80ad3ab](https://github.com/marcmarine/western-signs/commit/80ad3abc828ce235655a072fd8d2e839889a8e24))

# [1.5.0](https://github.com/marcmarine/western-signs/compare/v1.4.1...v1.5.0) (2025-06-25)


### Features

* Add translations in Catalan ([7e7e06d](https://github.com/marcmarine/western-signs/commit/7e7e06d90c41a2032ebf128335ddb08398bfef71))
* Add TypeScript declaration generation with plugin ([831188c](https://github.com/marcmarine/western-signs/commit/831188cd3fad7405fc1a0f53ef13e596a3ed1ae0))

## [1.4.1](https://github.com/marcmarine/western-signs/compare/v1.4.0...v1.4.1) (2025-04-17)


### Bug Fixes

* **docs:** Add collapsible WordArt section ([dce3aee](https://github.com/marcmarine/western-signs/commit/dce3aee5875563c1feda842f6eaed153e666b1b3))

# [1.4.0](https://github.com/marcmarine/western-signs/compare/v1.3.0...v1.4.0) (2024-12-10)


### Features

* Introduce astrological houses ([0894e74](https://github.com/marcmarine/western-signs/commit/0894e74436df7cf4bf9968183179a7e64cfd3c7c))

# [1.3.0](https://github.com/marcmarine/western-signs/compare/v1.2.0...v1.3.0) (2024-09-21)


### Bug Fixes

* **data:** Correct date ranges for signs ([82bb180](https://github.com/marcmarine/western-signs/commit/82bb18012f7a40c00f158d8565497472885b3240))


### Features

* **methods:** Add `getSignByDate` method with tests ([7dfb74e](https://github.com/marcmarine/western-signs/commit/7dfb74ed31f2bef03fd89cdc21fb12aed508544b))

# [1.2.0](https://github.com/marcmarine/western-signs/compare/v1.1.1...v1.2.0) (2024-09-19)


### Bug Fixes

* **constants:** Correct THROAT constant name ([9e27833](https://github.com/marcmarine/western-signs/commit/9e27833c8b72a908f1feb0efe74b39d397d5fa3b))


### Features

* **data:** Add `startDate` and `endDate` for signs ([c352ea5](https://github.com/marcmarine/western-signs/commit/c352ea50256a3893493e3ce3d1b6941dbc4dfee0))

## [1.1.1](https://github.com/marcmarine/western-signs/compare/v1.1.0...v1.1.1) (2024-08-18)


### Bug Fixes

* **methods:** Rename `getAllSigns` to `getSigns` ([09fbb93](https://github.com/marcmarine/western-signs/commit/09fbb93dbbad56dee31bcc748103fe2873575bd0))

# [1.1.0](https://github.com/marcmarine/western-signs/compare/v1.0.0...v1.1.0) (2024-08-02)


### Features

* **data:** Enhance sign information with additional details ([dd985ce](https://github.com/marcmarine/western-signs/commit/dd985ced556ced626f2f1d9cfccbc33075a07f62))

# 1.0.0 (2024-07-23)


### Bug Fixes

* **ci:** Update Node.js version to >= 20.8.1 ([48af072](https://github.com/marcmarine/western-signs/commit/48af07255942557af7654042042107554b68488d))
