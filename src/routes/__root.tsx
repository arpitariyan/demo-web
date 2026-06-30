import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { StoreProvider } from "@/lib/store";
import { CompareProvider, QuickViewProvider } from "@/lib/compare";
import { CompareDrawer } from "@/components/commerce/compare-drawer";
import { QuickViewDialog } from "@/components/commerce/quick-view-dialog";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-3">Error 404</p>
        <h1 className="text-6xl font-bold tracking-tighter mb-3">Off the grid.</h1>
        <p className="text-sm text-muted-foreground mb-8">
          The page you're looking for doesn't exist. It may have been moved or never existed in the first place.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background transition-transform hover:scale-[1.02]"
          >
            Back home
          </Link>
          <Link
            to="/categories"
            className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary transition-colors"
          >
            Browse catalog
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page failed to load. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-background"
          >
            Try again
          </button>
          <a href="/" className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-secondary">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AXON — Premium Multi-Vendor Marketplace" },
      {
        name: "description",
        content:
          "AXON is a premium multi-vendor marketplace for considered technology, design, and craft. Curated by experts, shipped globally.",
      },
      { name: "author", content: "AXON" },
      { property: "og:title", content: "AXON — Premium Multi-Vendor Marketplace" },
      {
        property: "og:description",
        content: "Curated tech and design from the world's most disciplined brands.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@AXON" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        <CompareProvider>
          <QuickViewProvider>
            <div className="min-h-screen flex flex-col bg-background text-foreground">
              <SiteHeader />
              <main className="flex-1">
                <Outlet />
              </main>
              <SiteFooter />
            </div>
            <QuickViewDialog />
            <CompareDrawer />
            <Toaster position="bottom-right" />
          </QuickViewProvider>
        </CompareProvider>
      </StoreProvider>
    </QueryClientProvider>
  );
}
