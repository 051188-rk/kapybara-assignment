"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink, loggerLink } from "@trpc/client";
import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "@/server/trpc/routers";

export const api = createTRPCReact<AppRouter>();
const getBaseUrl = () => (typeof window !== "undefined" ? "" : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export default function Providers({ children }: { children: React.ReactNode }) {
  const [qc] = React.useState(() => new QueryClient());
  const [client] = React.useState(() => api.createClient({
    links: [
      loggerLink({ enabled: () => process.env.NODE_ENV === "development" }),
      httpBatchLink({ url: `${getBaseUrl()}/api/trpc` }),
    ],
  }));
  return (
    <api.Provider client={client} queryClient={qc}>
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    </api.Provider>
  );
}
