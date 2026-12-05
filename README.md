# Hounna Lil Tamkeen website

Custom-coded website with a content editor at `/admin` (Sveltia CMS).
Content lives in `content/*.json`; photos in `img/` and `img/uploads/`.
Every change on the `main` branch is uploaded to HostArmada automatically.

## Folder map

| Path | What it is |
|---|---|
| `index.html`, `our-work.html`, `partners.html`, `donors.html` | The pages |
| `style.css`, `site.js` | Design and page script (shared by all pages) |
| `content/` | Projects, sessions, donors, partners, areas, contact details |
| `img/`, `img/uploads/` | Photos (editor uploads go to `img/uploads/`) |
| `admin/` | The content editor and its settings (`config.yml`) |
| `.github/workflows/deploy.yml` | Automatic upload to HostArmada |
| `.htaccess`, `robots.txt` | Server settings (HTTPS, caching, hide /admin from Google) |

## One-time set-up

### 1. HostArmada (cPanel)
1. Create the temporary domain or subdomain and turn on SSL for it (SSL/TLS Status > Run AutoSSL).
2. Note the folder the domain points to (cPanel > Domains), e.g. `/home/USER/hounna.example.com`.
3. cPanel > FTP Accounts: create an account whose directory is that folder. Note the server, username and password.

### 2. GitHub
1. Create the repository `hounna-website` (private is fine) and upload all these files, including the hidden `.github` folder and `.htaccess`.
2. Repository > Settings > Secrets and variables > Actions > New repository secret, add:
   - `FTP_SERVER`: e.g. `ftp.example.com`
   - `FTP_USERNAME`: the FTP account username (often `name@example.com`)
   - `FTP_PASSWORD`: its password
   - `FTP_DIR`: `./` (the FTP account already opens in the website folder)
3. Actions tab > "Publish website" > Run workflow. The site appears on the temporary domain within a minute or two.
   If the upload fails with a TLS error, change `protocol: ftps` to `protocol: ftp` in `.github/workflows/deploy.yml`.

### 3. Editor login (Cloudflare, free)
1. Deploy the login helper: https://github.com/sveltia/sveltia-cms-auth ("Deploy to Cloudflare Workers").
   Its address looks like `https://sveltia-cms-auth.NAME.workers.dev`.
2. GitHub > Settings > Developer settings > OAuth Apps > New OAuth App:
   - Homepage URL: the website address
   - Authorization callback URL: `https://sveltia-cms-auth.NAME.workers.dev/callback`
   - Generate a client secret.
3. Cloudflare > Workers > sveltia-cms-auth > Settings > Variables:
   - `GITHUB_CLIENT_ID`: the Client ID
   - `GITHUB_CLIENT_SECRET`: the Client Secret (Encrypt)
   - `ALLOWED_DOMAINS`: the website domain, e.g. `hounna.example.com`

### 4. Fill in `admin/config.yml`
Replace the four `FILL-IN` values: the repository (`account/hounna-website`), the worker address (`base_url`) and the website address (`site_url`, `display_url`).

### 5. Team access
Each editor creates a free GitHub account; add them under Repository > Settings > Collaborators (Write access).
They then open `https://THE-DOMAIN/admin`, sign in with GitHub, edit, and click Save. Changes go live in 1–2 minutes.

## Moving to the final domain
Point the final domain to the same folder (or a new FTP account and `FTP_DIR`), then update
`ALLOWED_DOMAINS` in Cloudflare, the OAuth app Homepage URL, and `site_url`/`display_url` in `admin/config.yml`.

## Contact form
By default the form opens the visitor's email app. To receive messages directly, create a free form at
Formspree (or similar) and paste its address into Contact details > Contact form address in the editor.
