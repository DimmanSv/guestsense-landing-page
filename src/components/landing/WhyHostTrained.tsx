import { ShieldCheck, Scale, BookCheck, AlignLeft, Gauge, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { appUrl } from "@/lib/utils";

const WhyHostTrained = () => {
  const { t } = useLanguage();

  const iconMap = [ShieldCheck, Scale, BookCheck, AlignLeft];

  return (
    <section id="why-host-trained" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t.hostVsGeneric.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.hostVsGeneric.subtitle}
          </p>
        </div>

        {/* Key Points */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-10 animate-fade-in-up animation-delay-100">
          {t.hostVsGeneric.points.map((point: { title: string; description: string }, index: number) => {
            const Icon = iconMap[index] ?? Gauge;
            return (
              <div
                key={index}
                className={`bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{point.title}</h3>
                <p className="text-muted-foreground">{point.description}</p>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="bg-card rounded-xl p-6 md:p-8 border border-border animate-fade-in-up animation-delay-200">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3 text-foreground">&nbsp;</TableHead>
                <TableHead className="w-1/3 text-foreground">{t.hostVsGeneric.table.genericHeader}</TableHead>
                <TableHead className="w-1/3 text-foreground">{t.hostVsGeneric.table.hostHeader}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {t.hostVsGeneric.table.rows.map(
                (
                  row: { label: string; generic: string; host: string },
                  idx: number,
                ) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium text-foreground">{row.label}</TableCell>
                    <TableCell className="text-muted-foreground">{row.generic}</TableCell>
                    <TableCell className="text-muted-foreground">{row.host}</TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="text-center text-foreground text-base sm:text-lg">
              {t.hostVsGeneric.cta.text}
            </p>
            <Button size="lg" asChild className="group">
              <a href={appUrl()} target="_blank" rel="noopener noreferrer">
                {t.hostVsGeneric.cta.button}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-center mt-6 animate-fade-in-up animation-delay-300">
          {t.hostVsGeneric.trustSignal}
        </p>
      </div>
    </section>
  );
};

export default WhyHostTrained;
