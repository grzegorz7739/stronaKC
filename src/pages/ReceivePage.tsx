import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Package, MapPin, Truck, CheckCircle, Clock, Box } from "lucide-react";
import flashLogo from "/ludek2.png";

const ReceivePage = () => {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isTracking, setIsTracking] = useState(false);

  const pickupPoints = [
    { city: "Warszawa", count: 850, popular: ["Mokotów", "Wola", "Praga"] },
    { city: "Kraków", count: 420, popular: ["Stare Miasto", "Nowa Huta", "Podgórze"] },
    { city: "Wrocław", count: 380, popular: ["Śródmieście", "Krzyki", "Psie Pole"] },
    { city: "Poznań", count: 320, popular: ["Jeżyce", "Grunwald", "Wilda"] },
  ];

  const trackingSteps = [
    { icon: Box, label: "Paczka nadana", date: "28.01.2024, 14:30", completed: true },
    { icon: Package, label: "W sortowni", date: "28.01.2024, 18:45", completed: true },
    { icon: Truck, label: "W drodze", date: "29.01.2024, 08:00", completed: true },
    { icon: MapPin, label: "W punkcie odbioru", date: "Oczekuje", completed: false },
  ];

  const handleTrack = () => {
    if (trackingNumber.trim()) {
      setIsTracking(true);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                Odbierz paczkę
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mt-2 mb-6">
                Śledź i odbierz <span className="text-gradient">swoją przesyłkę</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Wprowadź numer przesyłki, aby sprawdzić jej aktualny status.
                Możesz też znaleźć najbliższy punkt odbioru.
              </p>

              {/* Tracking Input */}
              <div className="bg-card p-6 rounded-2xl border border-border shadow-lg">
                <label className="block text-sm font-medium mb-2">Numer przesyłki</label>
                <div className="flex gap-3">
                  <Input
                    placeholder="np. FLASH123456789"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="flex-1"
                  />
                  <Button variant="flash" onClick={handleTrack}>
                    <Search className="w-5 h-5" />
                    Śledź
                  </Button>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src={flashLogo}
                alt="FLASH Delivery"
                className="w-full max-w-md mx-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tracking Result */}
      {isTracking && (
        <section className="py-12 bg-card border-y border-border animate-fade-in">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm text-muted-foreground">Numer przesyłki</p>
                <p className="text-xl font-bold">{trackingNumber || "FLASH123456789"}</p>
              </div>
              <div className="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium">
                W drodze
              </div>
            </div>

            <div className="relative">
              {trackingSteps.map((step, index) => (
                <div key={step.label} className="flex gap-4 mb-6 last:mb-0">
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step.completed ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    {index < trackingSteps.length - 1 && (
                      <div className={`absolute left-1/2 top-12 w-0.5 h-6 -translate-x-1/2 ${step.completed ? 'bg-primary' : 'bg-muted'
                        }`} />
                    )}
                  </div>
                  <div className="pt-2">
                    <p className={`font-medium ${step.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {step.label}
                    </p>
                    <p className="text-sm text-muted-foreground">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pickup Points */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Punkty odbioru
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-4">
              Ponad <span className="text-gradient">5000 punktów</span> w całej Polsce
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Odbierz paczkę w dogodnym dla siebie miejscu — sklepy, stacje pociągów,
              centra handlowe i wiele więcej.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pickupPoints.map((point) => (
              <div key={point.city} className="bg-card rounded-2xl p-6 border border-border card-hover">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-xl">{point.city}</h3>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {point.count}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Popularne dzielnice:</p>
                <div className="flex flex-wrap gap-2">
                  {point.popular.map((area) => (
                    <span key={area} className="px-2 py-1 bg-muted rounded-md text-xs">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="flashOutline" size="lg">
              <MapPin className="w-5 h-5" /> Znajdź najbliższy punkt
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 dark-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-flash-cream">
              Jak odebrać paczkę?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "1", title: "Otrzymaj SMS", desc: "Gdy paczka dotrze do punktu, dostaniesz powiadomienie z kodem" },
              { step: "2", title: "Idź do punktu", desc: "Udaj się do wybranego punktu odbioru w dogodnym dla Ciebie czasie" },
              { step: "3", title: "Odbierz paczkę", desc: "Pokaż kod i odbierz swoją przesyłkę — to wszystko!" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-extrabold text-primary">{item.step}</span>
                </div>
                <h3 className="font-bold text-xl text-flash-cream mb-2">{item.title}</h3>
                <p className="text-flash-cream/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ReceivePage;
