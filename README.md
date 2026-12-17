# Piedmont Math Tutoring

Static site for Piedmont Math Tutoring, hosted on GitHub Pages.

- `index.html`: the page
- `assets/styles.css`, `assets/script.js`: styles, mobile menu and inquiry form
- `.nojekyll`: tells GitHub Pages to serve the files as they are

The inquiry form posts to [Web3Forms](https://web3forms.com). Submissions are emailed to the
address the access key in `index.html` was created with. To change the address, create a new
key there and replace the `access_key` value.

## Deploy to GitHub Pages

1. Create an empty public repository on GitHub, e.g. `math`.
2. From this folder:

   ```bash
   git add -A
   git commit -m "Piedmont Math Tutoring site"
   git remote add origin git@github.com:<your-user>/math.git
   git push -u origin main
   ```

3. On GitHub: repository **Settings → Pages → Build and deployment**, set Source to
   **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute the site is at `https://<your-user>.github.io/math/`.
   Naming the repository `<your-user>.github.io` puts it at `https://<your-user>.github.io/` instead.

## Custom domain (optional)

In **Settings → Pages → Custom domain**, enter the domain (e.g. `www.example.com`); GitHub adds a
`CNAME` file. At your DNS provider, add a `CNAME` record for `www` pointing to
`<your-user>.github.io`. Tick **Enforce HTTPS** once the certificate is issued.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
