# Rookie-Cookies

> **Security warning:** This repository contains code that harvests browser cookies, storage values, and form credentials. Do not execute, deploy, or integrate it.

## Purpose

Rookie-Cookies is currently untrusted and should be used only for authorized security research, defensive analysis, or isolated malware inspection.

Potentially dangerous behavior includes:

- Reading browser local/session storage
- Capturing form input values
- Sending collected data to remote endpoints
- Sending alerts to external messaging services

## Safe Usage

Use the source code only inside an isolated environment with no access to:

- Real credentials or browser sessions
- Personal or sensitive data
- Production networks
- Telegram or other external services
- Publicly reachable endpoints

Recommended practices:

1. Never browse with real accounts while testing.
2. Remove placeholder and live collection endpoints.
3. Use synthetic test data.
4. Run under an isolated virtual machine or container.
5. Review the code before any execution.

## Files

- `surger.js` — JavaScript that collects browser data and form inputs.
- `surger.py` — HTTP collector that can receive and forward payloads.

## License

MIT License. Copyright (c) 2026 Chhinglim.
