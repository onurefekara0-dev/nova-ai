# Nova AI Web — deploy package

This package is a mobile-first dark/purple web chat with a Vercel serverless API route. The OpenAI key is read only by the server function and must never be placed in browser JavaScript.

## Deploy from an iPhone (no local PC required)
1. Sign in to GitHub and create a new private repository.
2. Upload the contents of this folder to the repository (not the outer ZIP).
3. Sign in to Vercel with GitHub and import that repository.
4. In Vercel project Settings → Environment Variables, add:
   - `OPENAI_API_KEY` = your secret API key
   - `OPENAI_MODEL` = `gpt-4.1-mini` (optional)
5. Deploy. Vercel will provide an HTTPS address.
6. Open the address in iPhone Safari → Share → Add to Home Screen.

## Important
- Never paste your API key into chat, HTML, GitHub, or a public repository.
- OpenAI API usage is billed separately from a ChatGPT subscription.
- This is an early MVP, not production-ready: no login, durable chat history, abuse controls/quotas, privacy/account deletion workflow, billing, subscription verification, or file/voice support yet. Add these before public launch.
- The Premium button is informational only; it does not charge users.
