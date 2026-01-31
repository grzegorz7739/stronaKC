import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Truck, Globe, Users, Award, Target, Heart, Zap, Shield } from "lucide-react";
import flashLogo from "/flash-logo.png";

const AboutPage = () => {
  const values = [
    {
      icon: Zap,
      title: "Szybkość",
      description: "Każda sekunda się liczy. Dostarczamy paczki w rekordowym czasie.",
    },
    {
      icon: Shield,
      title: "Bezpieczeństwo",
      description: "Twoje przesyłki są u nas w 100% bezpieczne i ubezpieczone.",
    },
    {
      icon: Heart,
      title: "Troska o klienta",
      description: "Stawiamy potrzeby naszych klientów na pierwszym miejscu.",
    },
    {
      icon: Target,
      title: "Precyzja",
      description: "Każda paczka trafia dokładnie tam, gdzie powinna.",
    },
  ];

  const team = [
    { stat: "5000+", label: "Kurierów" },
    { stat: "2000+", label: "Pojazdów" },
    { stat: "150+", label: "Oddziałów" },
    { stat: "24/7", label: "Wsparcie" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                O nas
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mt-2 mb-6">
                Poznaj <span className="text-gradient">FLASH</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                FLASH to nowoczesna firma kurierska, która zrewolucjonizowała rynek dostaw
                w Polsce. Założona w 2015 roku z pasji do perfekcji i szybkości, dzisiaj
                jesteśmy liderem w branży logistycznej.
              </p>
              <p className="text-lg text-muted-foreground">
                Nasza misja jest prosta: dostarczać paczki szybciej, bezpieczniej
                i wygodniej niż ktokolwiek inny. Z nami każda przesyłka jest traktowana
                priorytetowo.
              </p>
            </div>
            {/* <div className="relative">
              <img
                src={flashLogo}
                alt="FLASH Courier"
                className="rounded-2xl shadow-xl w-full max-w-md mx-auto"
              />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-primary-foreground font-extrabold text-2xl">9+</span>
              </div>
              <p className="absolute -bottom-6 left-24 text-sm text-muted-foreground">lat doświadczenia</p>
            </div> */}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 dark-section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-4xl md:text-5xl font-extrabold text-primary mb-2">{item.stat}</p>
                <p className="text-flash-cream/70">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Nasze wartości
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2">
              To, co nas definiuje
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-background rounded-2xl p-6 border border-border card-hover text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Nasza historia
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-8">
              Od startupu do lidera rynku
            </h2>
            <div className="space-y-6 text-left">
              <p className="text-muted-foreground text-lg">
                <strong className="text-foreground">2015</strong> — Rozpoczęliśmy działalność
                z jednym samochodem i wielkim marzeniem. Nasz założyciel, były kuryer z 10-letnim
                doświadczeniem, wiedział, że branża potrzebuje świeżego spojrzenia.
              </p>
              <p className="text-muted-foreground text-lg">
                <strong className="text-foreground">2018</strong> — Rozszerzyliśmy działalność
                na cały kraj. 500 kurierów i 200 pojazdów obsługiwało już tysiące przesyłek dziennie.
              </p>
              <p className="text-muted-foreground text-lg">
                <strong className="text-foreground">2021</strong> — Wprowadziliśmy rewolucyjną
                aplikację do śledzenia przesyłek w czasie rzeczywistym i sieć 5000 punktów odbioru.
              </p>
              <p className="text-muted-foreground text-lg">
                <strong className="text-foreground">2024</strong> — Dziś obsługujemy ponad
                10 milionów przesyłek rocznie i jesteśmy jedną z najszybciej rozwijających się
                firm kurierskich w Europie Środkowej.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
