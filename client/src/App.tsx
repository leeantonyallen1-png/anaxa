import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "@/hooks/useAuth";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import Demo from "./pages/Demo";
import Resources from "./pages/Resources";
import Product from "./pages/Product";
import InteractiveDemo from "./pages/InteractiveDemo";
import FAQ from "./pages/FAQ";
import AICrawlerInfo from "./pages/AICrawlerInfo";
import SubscriptionSettings from "./pages/SubscriptionSettings";
import HotOpportunitiesWAMining from "./pages/articles/HotOpportunitiesWAMining";
import ROICaseStudy from "./pages/articles/ROICaseStudy";
import LeadGenMistakes from "./pages/articles/LeadGenMistakes";
import ProcurementCycles from "./pages/articles/ProcurementCycles";
import CoverOverlay from "./components/CoverOverlay";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/settings/subscription" component={SubscriptionSettings} />
      <Route path={"/product"} component={Product} />
      <Route path={"/pricing"} component={Pricing} />
      <Route path={"/demo"} component={Demo} />
      <Route path={"/interactive-demo"} component={InteractiveDemo} />
      <Route path={"/faq"} component={FAQ} />
      <Route path={"/resources"} component={Resources} />
      <Route path={"/about"} component={About} />
      <Route path={"/ai-crawler-info"} component={AICrawlerInfo} />
      <Route path={"/articles/hot-opportunities-wa-mining"} component={HotOpportunitiesWAMining} />
      <Route path={"/articles/roi-case-study"} component={ROICaseStudy} />
      <Route path={"/articles/lead-gen-mistakes"} component={LeadGenMistakes} />
      <Route path={"/articles/procurement-cycles"} component={ProcurementCycles} />
      <Route path={"/privacy-policy"} component={PrivacyPolicy} />
      <Route path={"/terms-of-service"} component={TermsOfService} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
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
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <CoverOverlay />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
