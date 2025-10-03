import * as React from 'react'
import { 
  createRouter, 
  RouterProvider, 
  createRootRoute, 
  createRoute as createTanStackRoute, 
  Outlet,
  createFileRoute,
} from '@tanstack/react-router'
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Index from "./pages/Index";
import History from "./pages/History";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Create root route
const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Outlet />
      </TooltipProvider>
    </QueryClientProvider>
  ),
})

// Create routes
const indexRoute = createFileRoute('/')({
  getParentRoute: () => rootRoute,
  component: Index,
})

const historyRoute = createFileRoute('/history')({
  getParentRoute: () => rootRoute,
  component: History,
})

const aboutRoute = createFileRoute('/about')({
  getParentRoute: () => rootRoute,
  component: About,
})

const contactRoute = createFileRoute('/contact')({
  getParentRoute: () => rootRoute,
  component: Contact,
})

const notFoundRoute = createFileRoute('/_notfound')({
  getParentRoute: () => rootRoute,
  component: NotFound,
})

// Create route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  historyRoute,
  aboutRoute,
  contactRoute,
  notFoundRoute,
])

// Create router
const router = createRouter({ 
  routeTree,
  defaultPreload: 'intent' as const,
  defaultPreloadStaleTime: 0,
  notFoundRoute,
})

// Register for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const App = () => <RouterProvider router={router} />

export default App;