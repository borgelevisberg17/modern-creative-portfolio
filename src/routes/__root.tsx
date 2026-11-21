import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

import { Header, Footer } from "@/components/site/Layout";
import { CursorFollower } from "@/components/site/CursorFollower";
import { MotionPreferenceProvider, useMotionPreference } from "@/components/site/MotionPreference";
import { entranceInitialState, entranceTransition, motionEase } from "@/lib/motion";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Erro 404</p>
        <h1 className="mt-4 text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que procura não existe ou foi movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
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
      { title: "Cachiluvia Soluções — Tecnologia, Gestão e Serviços" },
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
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap",
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Fredoka:wght@500;600;700&display=swap",
      },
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
    <html lang="pt">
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

function useContentProtection() {
  useEffect(() => {
    // Bloquear clique direito (menu de contexto) para impedir descarregar imagens e copiar
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Bloquear atalhos de teclado (Ctrl+C, Ctrl+A, Ctrl+U, Ctrl+S, Ctrl+P)
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;
      if (isInput) return;

      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "c" ||
          e.key === "C" ||
          e.key === "a" ||
          e.key === "A" ||
          e.key === "s" ||
          e.key === "S" ||
          e.key === "u" ||
          e.key === "U" ||
          e.key === "p" ||
          e.key === "P")
      ) {
        e.preventDefault();
      }
    };

    // Bloquear evento de cópia
    const handleCopy = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;
      if (!isInput) {
        e.preventDefault();
      }
    };

    // Bloquear arrasto de imagens (drag to download)
    const handleDragStart = (e: DragEvent) => {
      if ((e.target as HTMLElement)?.tagName === "IMG") {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("copy", handleCopy);
    document.addEventListener("dragstart", handleDragStart);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("copy", handleCopy);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);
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
  const prefersReducedMotion = useMotionPreference();
  // Remount after the saved/system preference resolves to avoid stale SSR motion styles.
  const motionPreference = prefersReducedMotion ? "reduced" : "full";
  const [isHydrated, setIsHydrated] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const previousPathname = useRef(pathname);
  const [transitionPathname, setTransitionPathname] = useState<string | null>(null);
  useContentProtection();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
    setTransitionPathname(pathname);
  }, [pathname]);

  useEffect(() => {
    if (prefersReducedMotion && transitionPathname !== null) setTransitionPathname(null);
  }, [prefersReducedMotion, transitionPathname]);

  return (
    <>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      {!isReviewRoute && <CursorFollower />}
      {!isReviewRoute && <Header />}
      <main ref={mainRef} id="main-content" tabIndex={-1} aria-label="Conteúdo principal" className={isReviewRoute ? "review-route-main" : undefined}>
        <motion.div
          key={`${pathname}-${motionPreference}-${isHydrated ? "hydrated" : "ssr"}`}
          initial={entranceInitialState(prefersReducedMotion, 10)}
          animate={{ opacity: 1, y: 0 }}
          transition={entranceTransition(prefersReducedMotion, 0.48)}
        >
          <Outlet />
        </motion.div>
      </main>
      {!isReviewRoute && <Footer />}
      <Toaster theme="light" position="bottom-right" />
      {transitionPathname && !prefersReducedMotion && (
        <>
          <motion.div
            key={`route-curtain-${transitionPathname}`}
            aria-hidden="true"
            className="route-transition-curtain"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.52, ease: motionEase.route }}
            style={{ transformOrigin: "top" }}
            onAnimationComplete={() =>
              setTransitionPathname((current) => (current === transitionPathname ? null : current))
            }
          />
          <motion.div
            key={`route-accent-curtain-${transitionPathname}`}
            aria-hidden="true"
            className="route-transition-accent"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{
              duration: 0.44,
              delay: 0.05,
              ease: motionEase.route,
            }}
            style={{ transformOrigin: "bottom" }}
            onAnimationComplete={() =>
              setTransitionPathname((current) => (current === transitionPathname ? null : current))
            }
          />
        </>
      )}
    </>
  );
}
