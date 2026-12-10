# AWS-SAA-C03-Interactive-learning-website


CloudQuest — AWS SAA Academy
============================

CloudQuest is an interactive study website for the AWS Certified Solutions Architect – Associate (SAA-C03) exam. It helps learners understand AWS services, practice architecture decisions, and work through networking problems without creating real AWS resources or paying for APIs.
<img width="3148" height="1638" alt="image" src="https://github.com/user-attachments/assets/45ed5a0e-ade6-4988-a850-bcef1aa57d7e" />
<img width="3096" height="1610" alt="image" src="https://github.com/user-attachments/assets/b365e734-0101-4015-a4ae-71012dc9cdd4" />
<img width="3076" height="1580" alt="image" src="https://github.com/user-attachments/assets/c365c83f-90cb-4276-a3f3-f18527066bb9" />
<img width="3106" height="1564" alt="image" src="https://github.com/user-attachments/assets/cd1d0e50-5cbd-4688-bf54-d60e775fc7e6" />





What you can do
---------------

-   Study 144 lessons across 13 modules with beginner, exam, and architect explanations, analogies, diagrams, and links to AWS documentation.
-   Practice 540 original questions, including 100 networking questions, and take six distinct 65-question timed mock exams.
-   Send simulated packets through a VPC to inspect routes, security groups, network ACLs, gateways, and return traffic.
-   Use the CIDR calculator and networking challenges to practice subnetting and troubleshooting.
-   Connect services in the architecture builder and check designs against ten scenario briefs.
-   Compare AWS services using tables and decision trees. Search the course with CloudMentor, a local knowledge-base assistant.
-   Review flashcards, mistakes, progress, achievements, study plans, and printable cheat sheets.
-   Create a local account when using the Node server. SQLite stores usernames, salted password hashes, and sessions.


<img width="3126" height="1638" alt="image" src="https://github.com/user-attachments/assets/2fd9fef7-5567-4568-8cbb-0fe0c6ee5189" />


Run locally
-----------

Install **Node.js 24 or newer**. In the project folder containing `package.json`, run:

```
npm ci
npm run dev
```

Open **<http://localhost:5173>**. Select **Sign in → Create account** to use a local account, or study as a guest. Stop the server with `Ctrl+C`.

On the author's Windows Git Bash setup, Node is installed at `D:\node.exe`. If `node --version` works but an npm script says `node is not recognized`, start the server directly:

```
/d/node.exe scripts/server.mjs
```

Build and test
--------------

```
npm test
npm run build
npm run preview
```

The tests cover course data, packet simulation, authentication, and core learning logic. `npm run preview` opens the production build at **<http://localhost:4173>**.

Accounts and progress
---------------------

The SQLite database is created at `var/accounts.sqlite` by default. Account passwords and session tokens are stored as hashes. **Study progress remains in this browser**, in a separate profile for each local account and for the guest. Signing in on another device does not synchronize lessons or results. Use **Settings → Export progress** and **Import progress** to move or back up your data. The database and its sidecar files are ignored by Git.

<img width="420" height="1630" alt="image" src="https://github.com/user-attachments/assets/6f861d10-6220-45fb-bd94-6a9a89aa67a3" />
Everything is ready to use!

Project layout
--------------

-   `src/` contains the interface, course data, learning logic, simulator, and architecture rules.
-   `server/` contains SQLite account handling.
-   `scripts/` contains the local server and static build.
-   `tests/` contains automated checks.
-   `assets/` contains original illustrations and interface icons.

See [SIMULATOR_RULES.md](SIMULATOR_RULES.md) for supported network behavior and [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md) for current limits. CloudQuest is an independent study project and is not affiliated with AWS. Practice percentages are raw scores, not official AWS scaled scores.
