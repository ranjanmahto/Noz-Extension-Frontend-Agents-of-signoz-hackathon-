#  Noz-Extension Frontend

Noz-Extension Frontend is a React-based dashboard that enables engineers to connect observability services with source code repositories and interact with an AI-powered SRE assistant.

---

## Features

- Workspace Status
- Repository List
- SigNoz Service List
- Service ↔ Repository Mapping
- AI Chat Interface
- Responsive Dashboard


---

## Screens

- Workspace Status
- GitHub Repositories
- SigNoz Services
- Mapping
- AI Chat

The chat interface remains disabled until service mapping is completed.

---

## Tech Stack

- React
- Vite
- Tailwind CSS
- Axios

---

## Project Structure

```
src/
├── components/
├── pages/
├── services/
├── App.jsx
└── main.jsx
```

---

## Backend

The frontend communicates with the backend APIs.

```
GET  /api/connect
POST /api/mapping
POST /api/chat/ask
```

Configure the API base URL in `src/services/api.js`.

Example

```javascript
const api = axios.create({
    baseURL: "http://localhost:3000/api"
});
```

---

## Installation

```bash
npm install
```

Run

```bash
npm run dev
```

---

## Dashboard Workflow

```
Load Workspace
        ↓
Repositories + Services
        ↓
Create Mapping
        ↓
Enable Chat
        ↓
Ask Questions
```

---

## Example Questions

```
Why is User-Service failing?

Show latest commits.

Explain this error.

Which repository is mapped to Payment-Service?
```

---

## Future Improvements

- User Authentication
- Workspace Persistence
- Multi-workspace Support
- Chat History
- Notifications

---

## License

MIT
