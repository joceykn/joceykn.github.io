# joceynewman.com/books

Book recommendations page. Plain HTML, CSS and JavaScript, with no build step. The page reads all its content from `data.json`.

## Files

```
books/
├── index.html        page shell (header, tabs, empty containers)
├── books.css         styles (same color/font tokens as the main site)
├── books.js          builds the page from data.json; no edits needed week to week
├── data.json         ALL the content: recommendations, history, removed, DNFs, favorites
├── vendor/
│   ├── gridjs.umd.js         table library for Reading History (Grid.js 5.0.2, MIT)
│   └── gridjs-LICENSE.txt
└── README.md
```

## Install

1. Copy the whole `books/` folder into the root of the site repo, next to the main `index.html`.
2. Commit and push. The page is served at `joceynewman.com/books/`.

The page has a `noindex` tag, so search engines won't list it. Anyone with the link can still open it.

## Weekly updates

Only `data.json` changes. Replace it with the new version and push:

```bash
cp ~/Downloads/data.json books/data.json
git add books/data.json
git commit -m "Books: weekly update"
git push
```

The page fetches `data.json` without caching, so a normal refresh shows the new list.

## Preview locally

Browsers block `fetch()` from `file://`, so opening `index.html` directly shows a "Couldn't load" message. Serve the folder instead:

```bash
cd path/to/site-repo
python3 -m http.server 8000
# then open http://localhost:8000/books/
```

## data.json at a glance

Each record sits on its own line, so weekly git diffs show exactly which books changed.

- `updated`: the text after "Last updated:" in the header (for example, "December 2026").
- `recommendations[]`: one record per card. Fields:
  - `tier`: `top`, `strong` or `look`.
  - `title`, `author`, `genre`, `why`, `source`, `status`.
  - `pages`: a number. Anything over 450 gets the pink "long" badge.
  - `goodreads`, `amazon`: full URLs. If one is left empty, that icon falls back to a search.
- `history[]`: `year`, `title`, `rating` (number) and `signal`. The year tiles and averages are computed from this list.
- `removed[]`: `title`, `reason`, `notes`.
- `dnf[]`, `olderFavorites[]`: plain lists of titles.

The header counts ("15 recommendations", "92 books read since 2023") are computed from the data, so they update on their own.
