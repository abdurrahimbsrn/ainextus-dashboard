# AI Nextus Dashboard

**A web interface for running AI models on your own machine.**

AI Nextus lets you download an AI model, start it with one click and use it
through a simple HTTP API. Each model runs in its own Docker container, so there
are no dependencies to install and your data stays on your machine.

This repository is the interface. The work is done by
[AINextus-Server](https://github.com/abdurrahimbsrn/AINextus-Server), the C++
backend that controls Docker and talks to the models.

![Model management](docs/models.png)

## Why it was built

Running AI models locally usually means terminal commands, conflicting library
versions and remembering which container uses which port. The dashboard replaces
that with one screen: see which models you have, start the one you need, copy its
address and call it from your own code.

## What you can do

**Model Management:** see the available models with their size and state, and
download, run, stop or delete them. When a model starts, its API address is shown
ready to copy.

**Containers:** follow running models with their uptime, API address, port and
number of requests.

![Active containers](docs/containers.png)

**System Status:** watch CPU, memory, model disk usage, total requests and
uptime, refreshed every 5 seconds.

The buttons at the top right rescan Docker and shut down the server together with
all running models.

## Getting started

You need Node.js and a running
[AINextus-Server](https://github.com/abdurrahimbsrn/AINextus-Server#build-and-run)
at `http://localhost:8300`. Then:

```bash
git clone https://github.com/abdurrahimbsrn/ainextus-dashboard.git
cd ainextus-dashboard
npm ci
npm start
```

The dashboard opens at `http://localhost:3000`. On first use, press the refresh
button at the top right so the list matches the models that are really on your
machine.

`http://localhost:3000` is the only origin the server allows by default. To serve
the dashboard from another address, set `AINEXTUS_CORS_ORIGIN` on the server.

## Scripts

| Command | Purpose |
|---|---|
| `npm start` | Development server |
| `npm test` | Tests |
| `npm run build` | Production build in `build/` |

## Project structure

```
src/
├── App.js                 State and model actions
├── services/Api.js        Calls to AINextus-Server
└── components/
    ├── content/           Models, Containers, System and Settings screens
    ├── layout/            Header, sidebar and main area
    ├── modals/            API address and scan dialogs
    └── shutdown/          Shutdown progress screens
```

## Limitations

- The server address is fixed to `http://localhost:8300` in the code.
- The search box and the Settings screen are not functional yet.
- Some interface texts are still in Turkish.

## Built with

React 19, Create React App, Tailwind CSS and Lucide icons.

## License

[MIT](LICENSE)
