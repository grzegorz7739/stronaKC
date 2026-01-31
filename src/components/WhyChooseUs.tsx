import { Check, Zap, Shield, Clock, Headphones, CreditCard, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Błyskawiczna dostawa",
      description: "Same day delivery w większych miastach. Express 24h w całej Polsce.",
    },
    {
      icon: Shield,
      title: "Pełne ubezpieczenie",
      description: "Każda przesyłka jest automatycznie ubezpieczona do 5000 zł.",
    },
    {
      icon: Clock,
      title: "Elastyczne godziny",
      description: "Dostarczamy od 8:00 do 21:00. Wybierz dogodny dla siebie termin.",
    },
    {
      icon: Headphones,
      title: "Wsparcie 24/7",
      description: "Nasz zespół jest dostępny całą dobę, aby pomóc w każdej sprawie.",
    },
    {
      icon: CreditCard,
      title: "Przejrzyste ceny",
      description: "Bez ukrytych opłat. Płacisz tylko za to, co widzisz w cenniku.",
    },
    {
      icon: MapPin,
      title: "Śledzenie na żywo",
      description: "Monitoruj swoją paczkę w czasie rzeczywistym na każdym etapie.",
    },
  ];

  return (
    <section id="nadaje" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Dlaczego my?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mt-2 mb-4">
            Wybierz <span className="text-gradient">FLASH</span> i zyskaj więcej
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferujemy nie tylko szybkość, ale kompleksową obsługę na najwyższym poziomie
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group relative bg-card rounded-2xl p-6 border border-border card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                    {benefit.title}
                    <Check className="w-4 h-4 text-primary" />
                  </h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="flash" size="xl">
            Rozpocznij już dziś
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
