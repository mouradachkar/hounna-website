# Hounna Lil Tamkeen website

Custom-coded website with a content editor at `/admin` (Sveltia CMS).
Content lives in `content/` (one file per project, session, donor and partner); photos in `img/uploads/`.
`data/` is rebuilt from `content/` by GitHub after every save (`scripts/build-data.mjs`); do not edit it by hand.
The server copies every change on the `main` branch within about 5 minutes.

## Folder map

| Path | What it is |
|---|---|
| `index.html`, `our-work.html`, `partners.html`, `donors.html` | The pages |
| `style.css`, `site.js` | Design and page script (shared by all pages) |
| `content/` | Projects, sessions, donors, partners (one file each), areas, contact details |
| `data/` | Combined lists the pages read, rebuilt automatically |
| `scripts/`, `.github/workflows/build-data.yml` | The rebuild step |
| `img/uploads/` | Photos and logos (the editor's media library) |
| `admin/` | The content editor and its settings (`config.yml`) |
| `.htaccess`, `robots.txt` | Server settings (HTTPS, caching, hide /admin from Google) |

## How updates reach the server
The server pulls the changes itself; nothing is pushed into it.

1. cPanel > Git Version Control keeps a copy of this repository in `~/repositories/hounna-website`.
2. A cron job (every 5 minutes) fetches the latest version and copies the website files into the website folder only:

```
cd $HOME/repositories/hounna-website && /usr/local/cpanel/3rdparty/bin/git fetch -q origin main && /usr/local/cpanel/3rdparty/bin/git reset -q --hard origin/main && rsync -rlt --exclude=.git --exclude=.github --exclude=.gitignore --exclude=README.md ./ $HOME/public_html/practical-aqua-chinchilla.65-86-32-83.cpanel.site/ >/dev/null 2>&1
```

The copy command lives on the server, not in this repository, so nothing committed here can run commands on the hosting account.

## Editor sign-in
- Now: open `/admin` on the GitHub Pages copy and use "Sign In with Token" (fine-grained token, this repository only, **Contents** and **Pull requests**: Read and write).
- At launch: set up the Cloudflare login helper (https://github.com/sveltia/sveltia-cms-auth), put its address in `base_url` in `admin/config.yml`, and add each team member as a collaborator so they can "Sign in with GitHub".

## Moving to the final domain
Point the final domain to the same folder (or a new FTP account and `FTP_DIR`), then update
`ALLOWED_DOMAINS` in Cloudflare, the OAuth app Homepage URL, and `site_url`/`display_url` in `admin/config.yml`.

## Contact form
By default the form opens the visitor's email app. To receive messages directly, create a free form at
Formspree (or similar) and paste its address into Contact details > Contact form address in the editor.

## Changing the design files
After editing `style.css` or `site.js`, raise the `?v=` number where the four pages link to them, so browsers load the new version instead of a cached one.

## Working in the editor
- **Drafts:** new entries and changes are saved as drafts first (on a separate branch). Move them to *In review* and *Ready*, then **Publish** to put them on the website.
- **Hide from website:** keeps an entry in the editor but takes it off the website.
- **Photos:** uploads are shrunk to 1800 px and converted to WebP automatically. Projects and sessions have a main photo plus an optional gallery.
- **Preview:** the panel beside each form shows the card as it will look on the website (`admin/preview.js`).
