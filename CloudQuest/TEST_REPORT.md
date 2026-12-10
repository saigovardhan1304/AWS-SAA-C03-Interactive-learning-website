
> cloudquest-saa-academy@1.0.0 test
> node --test

✔ CIDR boundaries, alignment, capacity and invalid addresses (3.00131ms)
✔ distinguishes intersection, disjoint and adjacent ranges (0.617414ms)
✔ longest prefix, static tie priority and no route (0.501006ms)
✔ security group uses any allow and protocol and range (0.489676ms)
✔ ACL uses first applicable numbered rule and default deny (0.418302ms)
✔ packet scenario blocks and repairs: public (3.143485ms)
✔ packet scenario blocks and repairs: private (1.254535ms)
✔ packet scenario blocks and repairs: reply (1.323043ms)
✔ packet scenario blocks and repairs: endpoint (1.630388ms)
✔ packet scenario blocks and repairs: longest (1.746414ms)
✔ packet scenario blocks and repairs: peer (1.341067ms)
✔ packet scenario blocks and repairs: hybrid (1.155309ms)
✔ packet scenario blocks and repairs: inbound (1.082994ms)
✔ peer ranges and return route checked independently (1.601643ms)
✔ state tracking admits return with no inbound SG, malformed packet is a diagnostic (0.435825ms)
✔ IAM subset: explicit deny, allow and implicit deny (0.221464ms)
✔ architecture checks directed paths; unconnected service inventory fails (2.389757ms)
✔ multi-answer scoring requires exact set, zero and duplicate handling (0.2297ms)
✔ timer expires at the absolute deadline across reloads (0.106539ms)
✔ six full forms, 390 distinct questions, domain approximation (3.929865ms)
✔ flashcards adapt to confidence and overdue time (0.29953ms)
✔ XP awards are unique and weakness follows genuine answers (1.120694ms)
✔ backup migration and validation (0.444531ms)
✔ course schema and all 13 modules (1.668829ms)
✔ bank has 500 unique questions, at least 100 networking scenarios, valid links and rationales (2.185384ms)
✔ exam guide and 876 source pages inventoried without gaps (1.047367ms)
✔ comparison entries and references complete (0.554786ms)
✔ SQLite accounts persist, passwords and session tokens stay hashed, and logout revokes access (1445.644893ms)
ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1590.193782

Browser validation passed in both development and production builds: signup, login, session reload, logout, guest isolation, lesson completion, bookmark, packet repair, design save, grading, mistake review, timed exam, flashcards, search, backup restore, theme and mobile navigation. To rerun browser checks, install Playwright and Chromium in a separate QA tooling folder. Set CQ_PLAYWRIGHT to the absolute path of its playwright package and CQ_CHROME to the browser executable. Run node scripts/browser-check.mjs after npm run build, then node scripts/browser-check.mjs --dev.
