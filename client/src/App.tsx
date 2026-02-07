import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import FloatingCTA from "./components/FloatingCTA";
import ScrollToTop from "./components/ScrollToTop";

const MainLanding = lazy(() => import("./pages/MainLanding"));
const LiquorStoreHome = lazy(() => import("./pages/LiquorStoreHome"));
const LiquorStorePricing = lazy(() => import("./pages/LiquorStorePricing"));
const LiquorStoreInvestors = lazy(() => import("./pages/LiquorStoreInvestors"));
const RestaurantHome = lazy(() => import("./pages/RestaurantHome"));
const RestaurantPricing = lazy(() => import("./pages/RestaurantPricing"));
const RestaurantInvestors = lazy(() => import("./pages/RestaurantInvestors"));
const Features = lazy(() => import("./pages/Features"));
const PricingHub = lazy(() => import("./pages/PricingHub"));
const DemoLanding = lazy(() => import("./pages/DemoLanding"));
const LiquorStoreDemo = lazy(() => import("./pages/LiquorStoreDemo"));
const RestaurantDemo = lazy(() => import("./pages/RestaurantDemo"));
const Signup = lazy(() => import("./pages/Signup"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const About = lazy(() => import("./pages/About"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Contact = lazy(() => import("./pages/Contact"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Cookies = lazy(() => import("./pages/Cookies"));
const Documentation = lazy(() => import("./pages/Documentation"));
const Survey = lazy(() => import("./pages/Survey"));
const SurveyAdmin = lazy(() => import("./pages/SurveyAdmin"));

function Router() {
  return (
    <Switch>
      {/* Main Landing - Industry Selector */}
      <Route path={"/"} component={MainLanding} />

      {/* Liquor Store AI Routes */}
      <Route path={"/liquor-store"} component={LiquorStoreHome} />
      <Route path={"/liquor-store/pricing"} component={LiquorStorePricing} />
      <Route path={"/liquor-store/investors"} component={LiquorStoreInvestors} />
      <Route path={"/liquor-store/features"} component={Features} />

      {/* Restaurant AI Routes */}
      <Route path={"/restaurant"} component={RestaurantHome} />
      <Route path={"/restaurant/pricing"} component={RestaurantPricing} />
      <Route path={"/restaurant/investors"} component={RestaurantInvestors} />

      {/* Legacy routes - redirect to new structure */}
      <Route path={"/pricing"} component={PricingHub} />
      <Route path={"/features"} component={Features} />

      {/* Demo Routes */}
      <Route path={"/demo"} component={DemoLanding} />
      <Route path={"/demo/liquorstoreai"} component={LiquorStoreDemo} />
      <Route path={"/demo/restaurant"} component={RestaurantDemo} />

      {/* Shared Routes */}
      <Route path={"/signup"} component={Signup} />
      <Route path={"/case-studies"} component={CaseStudies} />
      <Route path={"/about"} component={About} />
      <Route path={"/blog"} component={Blog} />
      <Route path={"/blog/:slug"} component={BlogPost} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/faq"} component={FAQ} />
      <Route path={"/privacy"} component={Privacy} />
      <Route path={"/terms"} component={Terms} />
      <Route path={"/cookies"} component={Cookies} />
      <Route path={"/docs"} component={Documentation} />
      <Route path={"/survey"} component={Survey} />
      <Route path={"/survey/admin"} component={SurveyAdmin} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function RouteLoadingFallback() {
  return (
    <div className="min-h-[40vh] flex items-center justify-center" role="status" aria-live="polite">
      <div className="text-sm text-muted-foreground animate-pulse">Loading...</div>
    </div>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-background focus:text-foreground focus:px-3 focus:py-2 focus:rounded-md focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Toaster />
          <ScrollToTop />
          <Suspense fallback={<RouteLoadingFallback />}>
            <Router />
          </Suspense>
          <FloatingCTA hideOnPages={["/contact", "/demo", "/demo/liquorstoreai", "/demo/restaurant", "/signup"]} />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
