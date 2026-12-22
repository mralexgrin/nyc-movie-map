# New York is the set

24 New York movies rebuilt as miniature 3D film sets. Step in, look closer, then see where in the city it happened.

**Live:** https://mralexgrin.github.io/nyc-movie-map/

    node serve.mjs   # http://localhost:4220

Plain HTML, CSS and JavaScript. No build step.

| | |
|---|---|
| `js/sets/` | The film sets, one function each, built from the parts in `js/kit.js` |
| `js/stage.js` | Camera and lights |
| `js/city.js` | The model city and the cab route |
| `js/app.js` | Screens |
| `js/walk.js` | My walk: saved places, walking order and Google Maps links |
| `tools/films.mjs` | Makes `js/films.js` from the facts in `docs/facts.json` |
| `tools/photos.mjs` | Photographs the sets for `img/`. Run it after changing a set |
| `tools/share.mjs` | Makes the picture for shared links |
| `tools/test.sh` | Walks every screen at phone and desktop size |

Map data: NYC Open Data. Every set is an original model; no film stills are used. three.js is MIT licensed, see `vendor/three-LICENSE`.
