# Deploy with SQLite accounts

Run one Node.js 24+ service with a writable persistent volume. From the repository root use `npm ci && npm run build` as the build command and `npm start` as the start command. Route HTTPS requests to the service on the provider-supplied PORT. Set NODE_ENV=production, PUBLIC_ORIGIN to the exact external HTTPS origin (no trailing slash), and CQ_DB to a file on the mounted volume, such as /data/cloudquest/accounts.sqlite. The service creates the directory and schema. Give the service user exclusive filesystem access. For a consistent backup, stop the service and copy the database directory including any WAL files; restore the directory before restarting. A fresh ephemeral disk loses accounts on replacement. Deploy one instance per database volume. Check persistent-volume charges for the selected host.

For a local production-mode smoke test run npm run build then npm start without NODE_ENV=production on localhost. Use localhost:4173. Production internet deployments must use HTTPS.

## Static guest edition

# Deploy on a free provider subdomain

1. Test locally following README.md. Build once with npm run build. The dist folder contains a complete static site.
2. In GitHub, create a repository for your project. From the extracted CloudQuest folder upload the source folders and root files, including package.json, package-lock.json and vercel.json. Keep the course PDF, progress exports and personal files outside the repository.
3. In Vercel, select a personal Hobby workspace, Add New → Project and import this repository. Choose the folder containing package.json as Root Directory. Choose Other as the framework, npm ci as the install command, npm run build as the build command, and dist as the output directory. Select Node 24 or later. Leave environment variables empty.
4. Deploy, open the assigned vercel.app URL and test a lesson and a packet trace. Hash-based routes survive refreshes and work on subpaths. No domain purchase is needed.
5. Commit changes to the connected production branch to redeploy. Use Settings → Export progress before changing domains.

Vercel Hobby is intended for personal noncommercial use and has usage limits. Check current terms: https://vercel.com/docs/plans/hobby . For Cloudflare Pages, upload the contents of dist or connect the repository using the same build command and output folder (https://developers.cloudflare.com/pages/platform/limits/). For GitHub Pages, publish the built assets from the selected branch/folder (https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Netlify can also host dist under its current plan limits. Hosting account setup is separate from studying locally.
