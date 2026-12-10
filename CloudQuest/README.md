# CloudQuest — AWS SAA Academy
A personal architecture studio with an offline course, a fictional IPv4 network lab, a design canvas and timed exams. No AWS account, API key, Docker image or cloud infrastructure is required.

## Start on Windows
Install Node.js 24 or newer from nodejs.org. Extract the ZIP in Explorer. Open the inner CloudQuest folder in VS Code, choose Terminal → New Terminal, then run:

```sh
npm ci
npm run dev
```

Open http://localhost:5173. Start with Networking lab → Security group vs NACL. Send the packet, inspect the dropped reply, change the subnet inbound ACL to allow TCP 1024–65535 and send again. Use Ctrl+C to stop the server.

Run npm test for automated checks. Run npm run build followed by npm run preview to study the production build at http://localhost:4173. Keep the same browser and address for progress. Export a backup from Settings before changing addresses or clearing browser data.

See DEPLOYMENT.md for hosting, NOTES_TRACEABILITY.md and EXAM_COVERAGE.md for curriculum mapping, and KNOWN_LIMITATIONS.md for simulation scope.

## Accounts and GitHub
Use Sign in → Create account when running the Node server. SQLite holds usernames, salted password hashes and expiring sessions. Each account has a separate browser-local study profile. Use Settings backups to transfer study data between devices. A shared operating-system login can access browser storage. Static deployments offer guest study only.

If Git Bash finds Node but npm scripts report “node is not recognized”, run `/d/node.exe scripts/server.mjs` directly from the project directory when Node is installed at D:\node.exe.

Commit the extracted source folder, including server, scripts, src, assets, tests, package manifests and .gitignore. Keep var/, database sidecars, real credentials and user backups off GitHub. Run npm ci, npm test and npm run build before pushing.
