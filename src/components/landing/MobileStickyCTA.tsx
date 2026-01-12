import { useEffect, useState } from "react";
import { appUrlForLanguage } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";

const MobileStickyCTA = () => {
  const { t, language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => {
      const isMobile = window.innerWidth < 768; // md breakpoint
      const hero = document.getElementById("hero");
      const footer = document.querySelector("footer") as HTMLElement | null;
      let pastHero = false;
      let nearFooter = false;

      if (hero) {
        const rect = hero.getBoundingClientRect();
        pastHero = rect.bottom <= 0; // scrolled past hero
      }

      if (footer) {
        const rect = footer.getBoundingClientRect();
        nearFooter = rect.top < window.innerHeight - 80; // avoid overlapping footer
      }

      setVisible(isMobile && pastHero && !nearFooter);
    };

    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, []);

  const handleClick = () => {
    window.location.href = appUrlForLanguage(language);
  };

  return (
    <div className="md:hidden fixed left-0 right-0 bottom-4 z-40 px-4 pointer-events-none">
      <div
        className={`flex justify-center transition-all duration-300 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <button
          onClick={handleClick}
          className="pointer-events-auto bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 py-2 shadow-lg"
          aria-label={t.hero.cta}
        >
          {t.hero.cta}
        </button>
      </div>
    </div>
  );
};

export default MobileStickyCTA;
