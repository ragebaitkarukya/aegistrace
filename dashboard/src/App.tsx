import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Layout from "./components/Layout";
import LiveFeed from "./views/LiveFeed";
import TraceDetail from "./views/TraceDetail";
import Agents from "./views/Agents";
import Alerts from "./views/Alerts";
import Reports from "./views/Reports";
import SettingsView from "./views/Settings";
import { useWebSocket } from "./hooks/useWebSocket";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 } },
});

function AppInner() {
  useWebSocket();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LiveFeed />} />
        <Route path="/trace/:traceId" element={<TraceDetail />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/agents/:agentId" element={<Agents />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<SettingsView />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
