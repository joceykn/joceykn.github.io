# joceynewman.com

Personal site for JKN Advising. Plain HTML, CSS and a little JavaScript, with no build step.

## Files

```
index.html          all page content
styles.css          all styling (colors are at the top in :root)
script.js           mobile menu, starts the Let's Talk animation on scroll, footer year (optional)
assets/img/         block logo (also the browser-tab icon), headshot, client logos, social preview image
CNAME               tells GitHub Pages to serve this at joceynewman.com
books/              book recommendations page at /books (see books/README.md)
```

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and go to http://localhost:8000.

## Common edits

- **Copy:** edit the text in `index.html`. Each section is marked with a `<!-- ===== Section ===== -->` comment.
- **Colors and fonts:** change the variables at the top of `styles.css`. Indigo is for structure (lines, buttons), pink for what's new or in motion.
- **After any change to `styles.css` or `script.js`:** bump the version in `index.html` (`?v=3` → `?v=4`) so browsers load the new file instead of a cached copy.
- **Add a client logo:** put the image in `assets/img/`, then add an `<li>` to the logo list in the "Trusted By" section. Use a square image so every tile is the same size; for a wide wordmark, center it on a white square first (like `veto-square.png`).
- **Animations:** all of them live in the "Motion" block at the end of `styles.css`, and none run for visitors who have turned on Reduce Motion. The hero tower stacks on page load (change each block's `animation-delay` in `index.html` to retime it); the 0 → 1 → 1,000 drawing plays when Let's Talk scrolls into view; card icons move on hover (mouse devices only).

## Publish with GitHub Pages

1. Create a repo (for example `joceynewman.com`) and push these files to the `main` branch.
2. In the repo, go to **Settings → Pages**, set **Source** to "Deploy from a branch", then choose `main` and `/ (root)`.
3. Under **Custom domain**, enter `joceynewman.com` (the `CNAME` file already does this), and tick **Enforce HTTPS** once it becomes available.
4. With your domain registrar, remove the current redirect to the Lovable site, then add:
   - Four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A `CNAME` record for `www` pointing to `<your-github-username>.github.io`

DNS changes can take a few hours to take effect.
