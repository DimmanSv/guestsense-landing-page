import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import CookieBanner from "@/components/CookieBanner";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiesPolicy from "./pages/CookiesPolicy";
import NotFound from "./pages/NotFound";
import { LanguageProvider, useLanguage } from "@/i18n/LanguageContext";
import ScrollToTop from "@/components/ScrollToTop";

const queryClient = new QueryClient();

// Route wrapper to set language based on explicit route
const LanguageRoute = ({ lang }: { lang: "en" | "el" }) => {
  const { setLanguage } = useLanguage();
  // Set the language when this route mounts
  useEffect(() => {
    setLanguage(lang);
  }, [lang, setLanguage]);
  return <Index />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <CookieBanner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Redirect root to Greek route */}
            <Route path="/" element={<Navigate to="/gr" replace />} />
            {/* Explicit language routes */}
            <Route path="/gr" element={<LanguageRoute lang="el" />} />
            <Route path="/en" element={<LanguageRoute lang="en" />} />
            <Route path="/el" element={<Navigate to="/en" replace />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookies-policy" element={<CookiesPolicy />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
