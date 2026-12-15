# joceynewman.com

Personal site for JKN Advising. Plain HTML, CSS and a little JavaScript, with no build step.

## Files

```
index.html          all page content
styles.css          all styling (colors are at the top in :root)
script.js           mobile menu, fade-in on scroll, footer year (optional)
assets/img/         logo, client logos, social preview image
CNAME               tells GitHub Pages to serve this at joceynewman.com
books/              book recommendations page at /books (see books/README.md)
```

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and go to http://localhost:8000.

## Common edits

- **Copy:** edit the text in `index.html`. Each section is marked with a `<!-- ===== Section ===== -->` comment.
- **Colors:** change the variables at the top of `styles.css`.
- **After any change to `styles.css`:** bump the version in `index.html` (`styles.css?v=2` → `?v=3`) so browsers load the new file instead of a cached copy.
- **Add a client logo:** put the image in `assets/img/`, then add an `<li>` to **both** logo lists in the "Trusted By" section. The second list is a hidden copy that makes the scroll loop seamlessly.

## Publish with GitHub Pages

1. Create a repo (for example `joceynewman.com`) and push these files to the `main` branch.
2. In the repo, go to **Settings → Pages**, set **Source** to "Deploy from a branch", then choose `main` and `/ (root)`.
3. Under **Custom domain**, enter `joceynewman.com` (the `CNAME` file already does this), and tick **Enforce HTTPS** once it becomes available.
4. With your domain registrar, remove the current redirect to the Lovable site, then add:
   - Four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A `CNAME` record for `www` pointing to `<your-github-username>.github.io`

DNS changes can take a few hours to take effect.
