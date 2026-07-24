# AI Notes Chatbot

Full-stack RAG application using React, Express, Gemini, LangChain, and Chroma.

## Local setup

Requirements: Node.js 20+, npm, MongoDB, and a running Chroma server.

```bash
npm install
npm run install:all
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm run dev
```

Set `GOOGLE_API_KEY`, `MONGODB_URI`, `JWT_SECRET`, and `CHROMA_URL` in `backend/.env`.

## Deployment

Deploy the backend to Render as a Node web service:

- Build command: `npm install && npm install --prefix backend`
- Start command: `npm start --prefix backend`
- Add all variables from `backend/.env.example` in Render.
- Use a managed MongoDB and hosted Chroma-compatible service.

Deploy the frontend to Vercel:

- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_URL` to the deployed Render backend URL.

## API overview

- `POST /auth/register`, `POST /auth/login`
- `POST /upload`
- `POST /ask`
- `GET /history`, `DELETE /history`
- `POST /study/:type`
- `GET /health`

All document, chat, and study routes require a JWT bearer token.
