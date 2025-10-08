import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import AccessHaitiChatbot from "@/components/AccessHaitiChatbot";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Internet from "@/pages/Internet";
import InternetFixe from "@/pages/InternetFixe";
import Mobile from "@/pages/Mobile";
import Coverage from "@/pages/Coverage";
import Contact from "@/pages/Contact";
import TV from "@/pages/TV";
import Business from "@/pages/Business";
import Deals from "@/pages/Deals";
import Equipements from "@/pages/Equipements";
import Illimite from "@/pages/Illimite";
import Bundle from "@/pages/Bundle";
import FAQ from "@/pages/FAQ";
import Blog from "@/pages/Blog";
import Entreprise from "@/pages/Entreprise";
import Stores from "@/pages/Stores";
import Alez from "@/pages/Alez";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/internet-fixe" component={InternetFixe} />
      <Route path="/internet" component={Internet} />
      <Route path="/alez" component={Alez} />
      <Route path="/prepaye" component={Alez} />
      <Route path="/mobile" component={Mobile} />
      <Route path="/tv" component={TV} />
      <Route path="/solutions" component={Business} />
      <Route path="/forfaits" component={Deals} />
      <Route path="/promotions" component={Deals} />
      <Route path="/bundle" component={Bundle} />
      <Route path="/couverture" component={Coverage} />
      <Route path="/contact" component={Contact} />
      <Route path="/faq" component={FAQ} />
      <Route path="/blog" component={Blog} />
      <Route path="/equipements" component={Equipements} />
      <Route path="/topup">
        {() => {
          window.location.href = 'https://topup.accesshaiti.net';
          return null;
        }}
      </Route>
      <Route path="/recharge">
        {() => {
          window.location.href = 'https://topup.accesshaiti.net';
          return null;
        }}
      </Route>
      <Route path="/illimite" component={Illimite} />
      <Route path="/entreprise" component={Entreprise} />
      <Route path="/magasins" component={Stores} />
      <Route path="/stores" component={Stores} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
          <AccessHaitiChatbot />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
