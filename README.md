# Piedmont Math Tutoring

Static site for Piedmont Math Tutoring, built from `anujra/math` and served at two addresses:

- **https://www.piedmontmath.com** (Cloudflare Pages)
- **https://anujra.github.io/math/** (GitHub Pages)

Both serve the same files from `main`; neither redirects to the other.

- `index.html`: the page
- `assets/styles.css`, `assets/script.js`: styles, mobile menu and inquiry form
- `.nojekyll`: tells GitHub Pages to serve the files as they are; Cloudflare ignores it

Asset paths in `index.html` must stay relative (`assets/...`, not `/assets/...`), because the
GitHub Pages copy lives under `/math/`.

The inquiry form posts to [Web3Forms](https://web3forms.com). Submissions are emailed to the
address the access key in `index.html` was created with. To change the address, create a new
key there and replace the `access_key` value.

## Publishing changes

Every push to `main` redeploys both copies, usually within a minute:

```bash
git add -A
git commit -m "Describe the change"
git push
```

Pushing any other branch creates a preview deployment at
`https://<branch>.piedmontmath.pages.dev`, without touching the live site.

The remote is `git@github-anujra:anujra/math.git`. `github-anujra` is a host alias in
`~/.ssh/config` that logs in to GitHub as `anujra` with `~/.ssh/id_ed25519_anujra`; plain
`git@github.com:` addresses use a different account that cannot push here.

## Hosting setup

Everything is in the Cloudflare account for anujra@gmail.com.

- **Cloudflare Pages project `piedmontmath`** (Workers & Pages): connected to `anujra/math` on
  GitHub through the Cloudflare Workers and Pages GitHub app. Production branch `main`, no
  framework preset, no build command, output directory `/`. Also served at
  `https://piedmontmath.pages.dev`. Custom domain `www.piedmontmath.com`.
- **DNS for `piedmontmath.com`**, both records **Proxied** (orange cloud):

  | Type  | Name  | Content                  | Why                                          |
  |-------|-------|--------------------------|----------------------------------------------|
  | CNAME | `www` | `piedmontmath.pages.dev` | Added by Pages when the custom domain was set |
  | AAAA  | `@`   | `100::`                  | Placeholder so Cloudflare receives the bare domain and can redirect it |

- **Redirect rule** (Rules → Redirect Rules): requests matching `http*://piedmontmath.com/*`
  get a 301 to `https://www.piedmontmath.com/${2}`, keeping the query string.

- **GitHub Pages:** repository **Settings → Pages**, Source **Deploy from a branch**, branch
  **main**, folder **/ (root)**, no custom domain. Leave the custom domain empty and don't add a
  `CNAME` file: either one makes `anujra.github.io/math/` redirect to that domain.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
