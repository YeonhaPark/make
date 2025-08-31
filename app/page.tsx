import { trpc, getQueryClient } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Client } from "./client";
import { Suspense } from "react";

export default async function Home() {
  const queryClient = getQueryClient();
  /* instead of directly calling data from a server component,
  we are leveraging tanstack react query's state and cache
  we are immediately populating the moment server component loads.
  This allows the client component to load instantly without waiting for data.
  */

  /* This only initiates the prefetching of the query 
  for sole purpose to populate the data on <Client /> */

  void queryClient.prefetchQuery(
    trpc.createAI.queryOptions({ text: "PREFETCH" })
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense fallback={<div>Loading...</div>}>
        <Client />
      </Suspense>
    </HydrationBoundary>
  );
}
