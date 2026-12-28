import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";

import { Header, Footer } from "@/components/site/Layout";
import { CursorFollower } from "@/components/site/CursorFollower";
import { MotionPreferenceProvider, useMotionPreference } from "@/components/site/MotionPreference";
import { ChristmasSnowOverlay } from "@/components/site/ChristmasSnowOverlay";
import { useChristmasSeason } from "@/lib/holiday-theme";
import "@/styles/christmas-theme.css";
import { WebGLStage } from "@/components/webgl/WebGLStage";
import { ScrollThreadStage } from "@/components/webgl/ScrollThreadStage";
import { PageTransitionPortal } from "@/components/site/PageTransitionPortal";
import { EditorialPreloader } from "@/components/webgl/EditorialPreloader";
import { SmoothScroll } from "@/components/webgl/SmoothScroll";
import { NotFound3DGame } from "@/components/webgl/NotFound3DGame";
import { motionEase } from "@/lib/motion";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return <NotFound3DGame />;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Algo correu mal</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ocorreu um erro inesperado. Pode tentar de novo ou voltar ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar de novo
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar ao início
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
      { name: "theme-color", content: "#06080E" },
      { title: "Cachiluvia Soluções | Tecnologia, Gestão e Serviços" },
      {
        name: "description",
        content: "Software, IA, cloud, consultoria e gestão empresarial em Angola.",
      },
      { property: "og:site_name", content: "Cachiluvia Soluções" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt" className="dark cch-immersive-dark">
      <head>
        <HeadContent />
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NG3435ZX"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="cch-immersive-body">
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
      <MotionPreferenceProvider>
        <RootContent />
      </MotionPreferenceProvider>
    </QueryClientProvider>
  );
}

function RootContent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isReviewRoute = pathname === "/avaliar";
  const isHomeRoute = pathname === "/" || pathname === "";
  const isOpaqueRoute = isHomeRoute || pathname.startsWith("/servicos") || pathname.startsWith("/portfolio") || pathname.startsWith("/processo") || pathname.startsWith("/sobre") ||
    pathname.startsWith("/contacto");
  const prefersReducedMotion = useMotionPreference();
  const isChristmas = useChristmasSeason();
  // Remount after the saved/system preference resolves to avoid stale SSR motion styles.
  const mainRef = useRef<HTMLElement>(null);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      {/* Skip background raymarcher on "/" where opaque sections & dedicated canvases cover 100% of the viewport */}
      {!isReviewRoute && !isOpaqueRoute && <WebGLStage />}
      {!isReviewRoute && <EditorialPreloader />}
      {!isReviewRoute && <SmoothScroll />}
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      {!isReviewRoute && <CursorFollower />}
      {!isReviewRoute && <ScrollThreadStage key={pathname} />}
      {!isReviewRoute && isChristmas && <ChristmasSnowOverlay />}
      {!isReviewRoute && <Header />}
      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        aria-label="Conteúdo principal"
        className={isReviewRoute ? "review-route-main" : "cch-immersive-main"}
      >
        <div key={pathname} className="cch-route-stage">
          <Outlet />
        </div>
      </main>
      {!isReviewRoute && <Footer />}
      {!isReviewRoute && <PageTransitionPortal />}
      <Toaster theme="dark" position="bottom-right" />
    </>
  );
}
