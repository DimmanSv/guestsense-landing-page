import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";

const CONSENT_KEY = "uprevue-cookie-consent";

const CookieBanner = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = window.localStorage.getItem(CONSENT_KEY);
    setVisible(consent !== "accepted");
  }, []);

  const accept = () => {
    window.localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label={t.cookieBanner?.ariaLabel || "Cookie notice"}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[720px] rounded-md border bg-background shadow-lg px-4 py-3 flex items-center gap-3"
    >
      <p className="text-sm text-foreground flex-1">{t.cookieBanner.text}</p>
      <Button size="sm" onClick={accept}>{t.cookieBanner.ok}</Button>
    </div>
  );
};

export default CookieBanner;
