# Arcana — Production-ready bundle (frontend + server stubs)

This package contains a frontend (static) and a Node.js server that validates an 'ident prompt' header and proxies model requests to an external model endpoint.

**Important:** This repository is a template. It purposely does NOT contain real API keys or credentials.

## Quick start (local, development)
1. Copy `.env.example` to `.env` and edit values (only for local testing).
2. Install dependencies and run:
   ```bash
   cd server
   npm install
   node index.js
   ```
3. Open http://localhost:3000/

## Production deployment recommendations
- **Do NOT** store secrets in the repo or in plaintext files. Use cloud secret managers:
  - AWS Secrets Manager / Parameter Store
  - GCP Secret Manager
  - Azure Key Vault
  - Or your hosting provider's secret env feature (Vercel, Render, Fly.io, etc.)
- **Model hosting:** Run Qwen-7B or other model behind an internal-only endpoint, or use a hosted provider with private network access. Set `MODEL_ENDPOINT` to that internal URL.
- **Image generation:** Host Diffusers/Stable Diffusion on a separate GPU server or use a managed API. The server should call it and return signed/temporary URLs to the frontend; do NOT expose storage buckets publicly without signed URLs.
- **HTTPS:** Always use TLS. If using a proxy (nginx) or cloud load balancer, terminate TLS there.
- **CORS:** Set `CORS_ORIGIN` to your frontend domain only.
- **Authentication:** Replace the demo `X-IDENT-PROMPT` header with proper auth (JWT/session cookies) and role-based access control.
- **Logging & monitoring:** Use structured logs and central logging (Papertrail/Elasticsearch/Stackdriver). Monitor model latency, error rates, and suspicious activity.
- **Data retention:** This template uses an in-memory map. For GDPR/privacy, avoid storing PII or store encrypted with user consent and retention policies.

## Files included
- `index.html`, `style.css`, `client.js` — frontend
- `server/index.js` — Express server and routing
- `server/package.json`
- `Dockerfile`, `docker-compose.yml`
- `.env.example` — example env vars (no secrets)
- `README_PRODUCTION.md` — this file

## Next steps I can do for you (pick any or I'll pick the most useful):
1. Provide a production-ready **Express + PM2 + nginx** deployment guide and Nginx config for proxying and TLS.
2. Implement OAuth2/JWT authentication + simple admin UI to rotate IDENT_PROMPT.
3. Add Qwen-7B integration example (code to call a specific provider API) — tell me which provider (Hugging Face, Qwen cloud, OpenAI-like).
4. Build an image-generation microservice using Diffusers + FastAPI + Dockerfile and provide signed S3 upload flow.

Tell me which of the above you'd like next; I will generate code and configuration right away.
