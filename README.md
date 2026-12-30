# Chaganti Kiran Legal AI

A local-first workspace to assist an Indian legal practice with research, drafting, matter organisation and document workflows.

> **Important:** This is an early development scaffold, not a legal advice system or production-ready case-management product. AI-generated content must be checked by a qualified advocate against current, authoritative law before use, sharing or filing.

## Product direction

- Indian legal research with source links, jurisdiction and effective-date awareness.
- Drafting workspace for notices, pleadings, applications, agreements and correspondence.
- Matter and client organisation.
- Document upload, indexing and retrieval.
- Practice administration: tasks, dates, fees and expenses.
- Telangana-focused workflows, with the ability to add other jurisdictions.

## Initial technical foundation

- Frontend: React + Vite
- API: Python + FastAPI
- Database: PostgreSQL with pgvector
- Local AI: Ollama (to be integrated after the basic app is running)
- Document processing: planned PDF/DOCX text extraction and OCR

## Repository safety

Do not commit client names, case papers, identity documents, privileged communications, passwords, API keys, database dumps or other confidential information. Keep real client documents on an appropriately protected local device or approved encrypted storage. The private GitHub setting is not a substitute for data protection.

## Development status

This repository currently contains the initial project scaffold. Authentication, authorisation, encryption, audit logging, legal-source ingestion, AI retrieval and production deployment are not yet implemented.

## Planned milestones

1. Establish the frontend and API locally.
2. Add secure authentication, roles and audit logs.
3. Build matter, client and document modules.
4. Add Indian legal-source research with citations and effective dates.
5. Add drafting templates and advocate review workflow.
6. Integrate local AI and retrieval.
7. Test security, backups and restore procedures before real practice use.

## Local development

### Requirements

- Git
- Node.js (LTS) and npm
- Python 3.11 or later
- Docker Engine and Docker Compose plugin (for PostgreSQL)

### Start the API

From the repository root:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API health check: http://127.0.0.1:8000/health

### Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

### Optional database

Copy `.env.example` to `.env`, then start PostgreSQL:

```bash
docker compose up -d db
```

Never commit your real `.env` file.

## Legal and safety principles

- Show the source, court, jurisdiction, publication/effective date and retrieval date for legal propositions wherever available.
- Distinguish current law from historical provisions and explain transition issues (including IPC/CrPC/Indian Evidence Act and BNS/BNSS/BSA).
- Never invent case citations, statutory sections, quotations or court holdings.
- Flag uncertain or incomplete research rather than presenting it as verified.
- Require advocate review before a document is treated as final or filed.
- Apply least-privilege access, encryption, retention controls and audit trails before storing real client data.

## Licence

No licence has been selected yet. All rights are reserved by default unless a licence is added.
