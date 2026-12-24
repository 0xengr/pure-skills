# Walking skeleton (first slice in an empty repo)

A walking skeleton is the thinnest end-to-end slice that proves the project can be built, tested, and run. It is not a feature demo.

## Include

- [ ] Minimal runnable entry point (HTTP route, CLI command, library export, UI shell).
- [ ] Test harness with one real behavior or smoke test that fails when broken.
- [ ] Format/lint/typecheck/build commands (depending on stack) and exact scripts documented.
- [ ] CI workflow running the same checks as local development.
- [ ] Environment/config validation; `.env.example` with placeholder names only.
- [ ] `README` setup/run/test commands and prerequisites.
- [ ] `.gitignore`; license if appropriate.
- [ ] Security defaults appropriate to stack (no secrets in code, safe defaults, dependency lockfile committed).

## Leave out

- Business features beyond the demo path.
- Premature abstractions, plugin systems, or full deployment infrastructure.
- Unrequested libraries/frameworks not in the approved spec.

## Done when

1. A fresh checkout can install, run tests, lint/typecheck, and build using documented commands.
2. The smoke test exercises the real entry path end-to-end.
3. Full verification evidence is recorded.
4. Next slices can plug into the skeleton without restructuring it.
