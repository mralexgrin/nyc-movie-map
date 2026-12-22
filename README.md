# New York is the set

New York movies rebuilt as miniature 3D film sets. Step in, look closer, then see where in the city it happened.

**Live:** https://mralexgrin.github.io/nyc-movie-map/

    node serve.mjs            # http://localhost:4220
    PAGES=1 node serve.mjs    # http://localhost:4220/nyc-movie-map/, served the way the live site is
    node tools/offline.mjs    # before every commit: lists the files for offline use

Plain HTML, CSS and JavaScript. No build step.

| | |
|---|---|
| `js/sets/` | The film sets, one function each, built from the parts in `js/kit.js` |
| `js/stage.js` | Camera and lights |
| `js/city.js` | The model city and the cab route |
| `js/closeup.js` | The daily close-ups: name the movie |
| `js/app.js` | Screens |
| `js/sets/index.js` | Which file holds which film. A new set file is one line |
| `js/walk.js` | My walk: saved places, walking order and Google Maps links |
| `sw.js` | Keeps the app working offline. Off on localhost unless the address has `?worker` |
| `tools/offline.mjs` | Finds every file by itself and marks its version in `sw.js` |
| `tools/icons.mjs` | Makes the home-screen icons from the app's cab |
| `tools/speed.mjs` | Measures loading and drawing on a slowed-down phone |
| `tools/films.mjs` | Makes `js/films.js` from the film lists and the facts in `docs/facts.json`. Add new films in `docs/films-more.json` |
| `tools/photos.mjs` | Photographs the sets for `img/`. Run it after changing a set |
| `tools/share.mjs` | Makes the picture for shared links |
| `tools/test.sh` | Walks every screen at phone and desktop size |

Map data: NYC Open Data. Every set is an original model; no film stills are used. three.js is MIT licensed, see `vendor/three-LICENSE`.
