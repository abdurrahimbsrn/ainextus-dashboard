# AI Nextus Dashboard

React interface for [AI Nextus Server](https://github.com/abdurrahimbsrn/AINextus-Server),
which runs AI models as Docker containers on your own machine.

- Download, start, stop and delete models
- See running containers and copy their API addresses
- Follow CPU, memory and disk usage
- Rescan Docker or shut the server down

## Getting started

Start AI Nextus Server first; the dashboard expects it at
`http://localhost:8300`. Then:

```bash
npm ci
npm start
```

The dashboard opens at `http://localhost:3000`, the only origin the server
allows by default. To serve it from another address, set `AINEXTUS_CORS_ORIGIN`
on the server.

## Scripts

| Command | Purpose |
|---|---|
| `npm start` | Development server |
| `npm test` | Tests |
| `npm run build` | Production build in `build/` |

Built with React 19, Create React App and Tailwind CSS.

## License

[MIT](LICENSE)
