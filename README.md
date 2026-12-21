# 🐜 Mruwa One

Self-hosted AI chat app with local `llama.cpp` support and a VS Code extension for sending code context. It also supports external Ollama endpoints and Anthropic Claude, and includes an admin panel plus experimental web scraping/extraction blocks.

## Features

### Multimodal Chat
- **SSE Streaming**: Streams responses token-by-token over `text/event-stream`, normalizing both `llama.cpp` and Anthropic Claude outputs into a single format on the backend.
- **Image Support**: Paste screenshots directly from the clipboard (`Ctrl+V`) to send Base64 images to vision models (e.g. `Qwen2.5-VL` or Claude).
- **Markdown & Syntax Highlighting**: Renders formatted Markdown and code blocks using `react-markdown` and `react-syntax-highlighter`.
- **Chat Management**: Auto-generates short chat titles (up to 4 words) after the first message. Supports pinning, renaming, and deleting conversations.
- **Per-Chat IDE Context Toggle**: Toggle VS Code code injection on or off per conversation.

### VS Code Extension (`code-context-handler`)
- Saves you from manually copy-pasting code snippets into the browser.
- Listens to `onDidChangeWindowState` — when you select code in the editor and switch windows (e.g. `Alt+Tab` to the browser), it automatically sends the file path, line numbers, language ID, and selected code to the server in the background.
- Caches a signature of the last selection so the same snippet is not uploaded twice.
- Stores the `vsc_...` API key in VS Code's native `SecretStorage` (`context.secrets`).

### LLM Backend & Auth
- **Local & Cloud Models**:
  - **Local `llama.cpp`**: `LlamaProcessService` spawns `llama-server` with startup flags stored in the database, kills orphaned processes on startup, waits for the server to start listening, and frees GPU VRAM on exit or crash (`SIGINT`, `SIGTERM`, uncaught exceptions).
  - **External Ollama / OpenAI API**: Can point to an external HTTP endpoint instead of spawning a local process (`USE_EXTERNAL_LLAMA="1"`).
  - **Anthropic Claude**: Optional streaming and vision support via `@anthropic-ai/sdk`, with an env flag (`LOCK_CLAUDE`) to disable access.
- **Auth & API Keys**: Google OAuth 2.0 login using `httpOnly` JWT cookies (with silent token renewal if expired less than 3 minutes ago). VS Code API keys are managed in the Admin Panel, support custom expiration dates, and are stored as **SHA-256** hashes in MariaDB/MySQL.

### Web Scraping & Extraction Blocks *(WIP)*
- **`CrawlerBlock`**: Fetches regular web pages and Reddit threads (by rewriting URLs to `.rss` feeds), strips layout elements (`cheerio`), replaces URLs with numbered references (`[1]`, `[2]`) to save tokens and avoid hallucinated links, and converts HTML to Markdown (`turndown`).
- **`ExtractorBlock`**: Sends Markdown to `llama.cpp` with strict `json_schema` output formatting and validates the returned JSON against an **Ajv** schema (demo in `Server/src/services/agent/testPipeline.ts`).
- **Job Queue**: Database tables (`agent_jobs`, `agent_steps`) and a polling worker (`workerService.ts`) prepared for running multi-step background jobs.

### UI Prototypes *(WIP)*
- **Admin Panel (`/adminPanel`)**: Working CRUD for VS Code API keys. The CPU/RAM/GPU usage gauges and model list cards currently use static mock data.
- **Mruwa Drive (`/drive`)**: Static UI layout for a cloud file browser with a folder tree and search bar.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Front-End** | React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router v8, `@react-oauth/google` |
| **Back-End** | Node.js, Express 5, TypeScript, Prisma ORM v7 (`@prisma/adapter-mariadb`), MariaDB / MySQL |
| **AI & Scraping** | `llama.cpp` (`llama-server`), Ollama-compatible HTTP API, Anthropic SDK, Cheerio, Turndown, Ajv |
| **Auth** | Google OAuth 2.0 (`google-auth-library`), `jsonwebtoken` (`httpOnly` cookies), `crypto` (`SHA-256`) |
| **VS Code Extension** | VS Code Extension API, TypeScript, esbuild |

## Repository Layout

| Directory | Description |
| :--- | :--- |
| `Front-End/` | React SPA (chat UI, admin panel, drive layout, Google login) |
| `Server/` | Express 5 API, Prisma DB layer, `llama-server` process manager, and scraping/extraction blocks |
| `vsCodeExtenion/code-context-handler/` | VS Code extension source code and prebuilt `.vsix` package |
| `Llama-cpp/` *(git-ignored)* | Local `llama.cpp` binaries and `.gguf` model files |

## Getting Started

### Prerequisites
- **Node.js v22.18+ or v24+** (needed to run `.ts` imports directly; alternatively use `tsx`)
- **MariaDB** or **MySQL** (default database name: `mruwaone`)
- Local **`llama.cpp`** (`llama-server`) + a `.gguf` model, an **Ollama**-compatible endpoint, or an **Anthropic API key**
- A **Google Cloud OAuth 2.0 Client ID**

### 1. Database & Backend (`Server`)

Install dependencies:

```bash
cd Server
npm install
```

Create a `.env` file in `Server/`:

```env
# Database (MariaDB / MySQL)
DATABASE_URL="mysql://root:your_password@localhost:3306/mruwaone"

# Auth
GOOGLE_CLIENT_ID="your_google_client_id.apps.googleusercontent.com"
JWT_SECRET="your_jwt_secret"

# Local / External LLM
# 0 = spawn local llama-server | 1 = use external HTTP endpoint
USE_EXTERNAL_LLAMA="0"
EXTERNAL_OLLAMA_LLAMA_ADRESS="http://127.0.0.1:8080/v1/chat/completions"
LLAMA_ADRESS="http://127.0.0.1:8080/v1/chat/completions"

# Anthropic Claude (optional)
CC="sk-ant-..."
LOCK_CLAUDE="1"
USE_CLAUDE_FOR_CHAT_NAMES="0"
```

> **Notes:**
> - Check your MariaDB connection settings in `Server/src/db/prisma.ts`.
> - When `USE_EXTERNAL_LLAMA="0"`, update `LLAMA_PATH` in `Server/src/services/llamaProcessService.ts` to point to your `llama.cpp` folder, and make sure the `models` table has a row (default ID on startup is `2`) with `startParams` set for `llama-server`.

Generate the Prisma client and push the schema:

```bash
npx prisma generate
npx prisma db push
```

Start the server (`http://localhost:3000`):

```bash
node src/index.ts
# or with tsx:
npx tsx src/index.ts
```

### 2. Front-End (`Front-End`)

In another terminal:

```bash
cd Front-End
npm install
```

Replace the `GoogleOAuthProvider` `clientId` in `Front-End/src/main.tsx` with your own Google OAuth Client ID, then run Vite (`http://localhost:5173`):

```bash
npm run dev
```

### 3. VS Code Extension (`code-context-handler`)

Install the prebuilt `.vsix` file or build it yourself:

```bash
cd vsCodeExtenion/code-context-handler
npm install
npm run package
```

1. In VS Code, go to **Extensions** (`Ctrl+Shift+X`) → `...` → **Install from VSIX...** and pick `code-context-handler-0.0.1.vsix`.
2. Log in to the web app, open **Admin Panel** (`/adminPanel`), and create a new API key starting with `vsc_`.
3. In VS Code, open the Command Palette (`Ctrl+Shift+P`), run **`AI: Połącz z serwerem (podaj klucz api)`**, and paste the key.
4. Click the **VS Code icon** in the chat input bar to enable context for that chat. Selecting code in VS Code and switching windows will now attach that snippet to your next message.

## API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/login` | Public | Verifies Google ID token and sets an `httpOnly` `authToken` JWT cookie |
| `GET` | `/api/chat/chats` | JWT Cookie | Lists all chats for the logged-in user |
| `GET` | `/api/chat/:chatId/history` | JWT Cookie | Returns message history for a chat |
| `POST` | `/api/chat/:chatId` | JWT Cookie | Sends a prompt (`chatId = -1` creates a new chat) and streams the SSE response |
| `PATCH` | `/api/chat/:chatId` | JWT Cookie | Renames a chat |
| `PATCH` | `/api/chat/:chatId/pin` | JWT Cookie | Pins or unpins a chat |
| `PATCH` | `/api/chat/:chatId/toggleContext` | JWT Cookie | Toggles VS Code context injection for a chat |
| `DELETE` | `/api/chat/:chatId` | JWT Cookie | Deletes a chat and its messages |
| `POST` | `/api/chat/uploadContext` | `Bearer vsc_...` | Receives the selected code snippet from the VS Code extension |
| `GET` | `/api/keys{/:keyid}` | JWT Cookie | Lists user API keys (or fetches metadata for one key) |
| `POST` | `/api/keys` | JWT Cookie | Creates or updates a hashed API key |
| `DELETE` | `/api/keys/:keyid` | JWT Cookie | Deletes an API key |

## Roadmap

- [x] Google OAuth 2.0 login + `httpOnly` JWT sessions with auto-renewal
- [x] Multimodal SSE chat (`llama.cpp`, external Ollama endpoints, Anthropic Claude)
- [x] VS Code extension (`code-context-handler`) + SHA-256 API keys
- [x] `CrawlerBlock` (web / Reddit RSS) and `ExtractorBlock` (JSON Schema + Ajv)
- [ ] Working model selector in the chat UI and model loading/unloading in the Admin Panel
- [ ] Real hardware usage endpoints (CPU, RAM, GPU, VRAM) for the Admin Panel
- [ ] Full background worker pipeline for `agent_jobs`
- [ ] File storage backend for **Mruwa Drive**

## Author

Created by **Mruwa (MMSolutions)**.
