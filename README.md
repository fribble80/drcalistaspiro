# drcalistaspiro.com.au

Website for Dr Calista Spiro, Upper GI & General Surgeon. Built with [Eleventy](https://www.11ty.dev/), edited with [Decap CMS](https://decapcms.org/), hosted on Netlify.

## Editing content
Go to `https://www.drcalistaspiro.com.au/admin/` and log in with GitHub. Every save commits to the repo and Netlify republishes the site in about a minute.

| What | Where in the CMS | File |
|---|---|---|
| Phone, fax, email, Healthlink, locations, hospitals | Practice details → Contact details | `src/_data/site.json` |
| Homepage headline and intro | Practice details → Homepage text | `src/_data/home.json` |
| Procedure cards | Practice details → Procedures | `src/_data/procedures.json` |
| Fee table | Practice details → Fees | `src/_data/fees.json` |
| About, For patients, For referrers, Privacy text | Pages | `src/*.md` |

Note: phone numbers written inside page body text (For patients, For referrers, Privacy) are plain text, so update them there too if they ever change.

## Running locally
```
npm install
npm start          # site at http://localhost:8080
npx decap-server   # (second terminal) CMS at http://localhost:8080/admin/ without logging in
```

## First-time setup
1. Create a GitHub repo (e.g. `drcalistaspiro`) and push this folder to `main`.
2. In Netlify: Add new site → Import from GitHub → choose the repo. Build settings come from `netlify.toml`.
3. GitHub login for the CMS: create a GitHub OAuth App (Settings → Developer settings → OAuth Apps) with callback URL `https://api.netlify.com/auth/done`, then add it as a GitHub authentication provider in your Netlify site settings (search the settings for "OAuth").
4. Edit `src/admin/config.yml` and set `repo:` to `your-username/drcalistaspiro`.
5. Domain: in Netlify add `drcalistaspiro.com.au` and `www.drcalistaspiro.com.au`, then in Wix's DNS settings for the domain point the records to Netlify as shown in Netlify's domain setup screen.
