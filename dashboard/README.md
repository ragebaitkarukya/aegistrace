<p align="center">
  <img src="../docs/media/logo.svg" alt="" width="44"><br>
  <b>AegisTrace dashboard</b><br>
  A live view of every run your agents make, what got flagged, and who's on the kill list.
</p>

<p align="center">
  <a href="../README.md">Main README</a> ·
  <a href="https://aegistrace-chi.vercel.app/docs">Docs</a>
</p>

---

The dashboard talks to the local engine over HTTP and a WebSocket. New traces and alerts show up as they happen, without refreshing.

## Run it

Start the engine first (see [Running it locally](../README.md#running-it-locally)), then:

```bash
cd dashboard
npm install
npm run dev
```

It opens on http://localhost:3001. To point it at an engine somewhere else, set `VITE_API_URL` (default `http://localhost:8000`).

## Views

| View | Route | What you can do there |
| --- | --- | --- |
| Live feed | `/` | Watch traces arrive in real time, each with its agent, status and anomaly score |
| Trace detail | `/trace/:traceId` | Read one run back step by step: the prompt, each reasoning step, each tool call with timing, and the final output |
| Agents | `/agents` | See every agent with its run count and average score. Each card shows whether the agent is killed, with a Kill or Revive button |
| Alerts | `/alerts` | Go through flagged runs, newest first, open the trace behind each one, and mark it reviewed |
| Reports | `/reports` | Pick agents and a format (SOC 2, GDPR or custom) and generate a PDF from the stored traces |
| Settings | `/settings` | Check the engine connection, its version and how many traces are stored |

## Stack

React 19, Vite, Tailwind CSS 4, TanStack Query for requests to the engine, Zustand for the live connection state, React Router and lucide icons.

## Where things live

| Path | What it is |
| --- | --- |
| `src/views/` | One file per view in the table above |
| `src/components/` | The layout, sidebar and the anomaly score badge |
| `src/hooks/useApi.ts` | TanStack Query hooks for every engine endpoint |
| `src/hooks/useWebSocket.ts` | The live connection to `/ws`, which pushes new traces and alerts into the store |
| `src/store/` | Zustand store for connection state and the live event list |
| `src/types/` | TypeScript types that mirror the engine's responses |

## Commands

```bash
npm run dev      # dev server on :3001
npm run build    # type-check and build to dist/
npm run lint     # ESLint
```
