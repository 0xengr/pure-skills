# Attack classes (coverage prompts)

Use only the classes relevant to the target and threat model. Each is a prompt for reachable boundary violations, not a checklist finding generator. Finding requires attacker, path, missing control, and concrete impact.

## Web and API

- Authentication bypass, session fixation/replay, weak token handling, missing logout/revocation
- Authorization: missing object/tenant checks (IDOR/BOLA), privilege escalation, role confusion
- Injection: SQL/NoSQL, command, template, expression, LDAP, header, log injection
- Input handling: unsafe deserialization, prototype pollution, path traversal/upload escape, SSRF, open redirect
- Output handling: XSS (stored/reflected/DOM), CSRF, CORS misconfiguration, clickjacking where impactful
- Business logic: race conditions, replay, quota/credit abuse, approval bypass, price manipulation
- Secrets/config exposure: committed secrets, debug endpoints, verbose errors, insecure defaults

## Client and mobile/desktop

- Untrusted storage, insecure IPC, WebView/bridge exposure, deep-link/intent hijacking
- Local file/path handling, update mechanism trust, permission model misuse
- Client-side-only authorization or hidden-role checks

## Data and privacy

- Sensitive data in logs/telemetry/caches, retention/deletion gaps, excessive collection
- Tenant isolation failures, backup/export leakage, PII exposure to unauthorized principals
- Cryptographic misuse: weak/randomness, bad key handling/storage, improper verification, TLS bypass

## Supply chain and build

- Dependency confusion/typosquatting, unpinned or unverified artifacts, install scripts
- CI/CD trust: pull_request_target misuse, secret exposure to forks, over-privileged tokens
- Unsafe release signing/publishing, tampered lockfiles

## Cloud and infrastructure

- Public storage/database/queue exposure, over-permissive IAM/roles, metadata service access (SSRF → credentials)
- Network boundary gaps, insecure container/IaC defaults, secret injection leaks
- Server-side request forgery and egress control failures

## AI / LLM features

- Prompt injection via untrusted content/tools, tool misuse with excessive agency
- Insecure output handling into code/commands/HTML/SQL, data exfiltration through tools
- RAG/vector store tenant leakage, training/eval data leakage, unsafe model/config exposure
- Cost/abuse and denial-of-service through unbounded loops/tool calls

## Binary, memory, and low-level

- Memory safety (overflow/use-after-free/double-free), parsing bugs, integer issues
- Sandbox escape, native addon boundary issues, unsafe FFI/interop

## Protocols, availability, and infrastructure logic

- Request smuggling, desync, cache poisoning, TLS/cert validation gaps
- Resource exhaustion, unbounded concurrency, algorithmic complexity DoS (only if reachable/impactful)
- Missing timeouts/retries creating failure amplification

## Process guidance

- Prefer 5–10 high-quality hypotheses over broad shallow scanning.
- For each candidate, ask: who is the attacker, what entry did they control, what control was missing, what asset/impact?
- Reject same-principal/self-impact, unreachable code, and defense-in-depth wishes without a boundary violation.
- When a confirmed high/medium finding is found, search for the same pattern (variants) elsewhere.
