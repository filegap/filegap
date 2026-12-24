# Privacy Policy (Project-Level)

`filegap` is privacy-first by design.

## Core commitment

Your files never leave your device during standard operation.
PDF processing must not require network requests in any channel (web, CLI, desktop app).

## Web app constraints

- No upload endpoint for PDF processing.
- Processing performed directly in browser memory.
- Output generated client-side and downloaded locally.
- No server-side fallback for PDF operations.

## Cross-project network rule

- Web: optional Simple Analytics requests may overlap local processing. Processing and downloads work without analytics or network access once required assets are loaded.
- CLI: no network requests during PDF processing.
- Desktop app: no network requests during PDF processing.

## Web analytics

Filegap skips the provider script when the browser signals Do Not Track or Global Privacy Control (GPC). Otherwise,
Simple Analytics can record page views, tool usage and distribution or support clicks.
Filegap passes only an approved event name. The provider can add technical context
such as the page path, browser, operating system, timestamp and a per-event ID.
We do not supply user identifiers, free-form input, error details or document data.
A download event counts a request, including a batch, and cannot confirm a save to disk.
Filegap drops missed events without storing or retrying them.

## Data Handling Guarantees

- PDF binary data must stay in local runtime memory.
- Logs must never contain PDF content, extracted text, or sensitive metadata.
- Crash/error reporting must redact file-related payloads by default.

## Transparency

- Source code is open for inspection.
- Data flow documentation is maintained in `docs/`.
