import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Package, Truck, MapPin, CreditCard, ArrowRight, Check } from "lucide-react";
import flashLogo from "/ludek.png";

const SendPage = () => {
  const [step, setStep] = useState(1);

  const packageSizes = [
    { id: "small", name: "Mała", dimensions: "do 8kg, 64x38x8 cm", price: "12,99 zł" },
    { id: "medium", name: "Średnia", dimensions: "do 25kg, 64x38x19 cm", price: "15,99 zł" },
    { id: "large", name: "Duża", dimensions: "do 30kg, 64x38x41 cm", price: "19,99 zł" },
  ];

  const deliveryOptions = [
    { id: "standard", name: "Standard", time: "2-3 dni robocze", price: "+0 zł" },
    { id: "express", name: "Express", time: "Następny dzień roboczy", price: "+5 zł" },
    { id: "sameday", name: "Same Day", time: "Tego samego dnia", price: "+15 zł" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                Nadaj paczkę
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mt-2 mb-6">
                Wyślij przesyłkę <span className="text-gradient">błyskawicznie</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Nadanie paczki z FLASH to kwestia kilku minut. Wypełnij formularz,
                wybierz opcję dostawy i gotowe — my zajmiemy się resztą.
              </p>
            </div>
            <div className="hidden lg:block">
              <img
                src={flashLogo}
                alt="FLASH App"
                className="w-full max-w-sm mx-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Steps Indicator */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {[
              { num: 1, label: "Rozmiar", icon: Package },
              { num: 2, label: "Adresy", icon: MapPin },
              { num: 3, label: "Dostawa", icon: Truck },
              { num: 4, label: "Płatność", icon: CreditCard },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className={`flex items-center gap-2 ${step >= s.num ? 'text-primary' : 'text-muted-foreground'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step > s.num
                      ? 'bg-primary text-primary-foreground'
                      : step === s.num
                        ? 'bg-primary/20 text-primary border-2 border-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                    {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                  </div>
                  <span className="hidden md:block font-medium">{s.label}</span>
                </div>
                {i < 3 && <div className={`w-8 md:w-16 h-0.5 mx-2 ${step > s.num ? 'bg-primary' : 'bg-muted'}`} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">

          {/* Step 1: Package Size */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Wybierz rozmiar paczki</h2>
              <div className="grid gap-4">
                {packageSizes.map((pkg) => (
                  <label
                    key={pkg.id}
                    className="flex items-center justify-between p-6 bg-card rounded-xl border-2 border-border hover:border-primary cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <input type="radio" name="size" className="w-5 h-5 accent-primary" />
                      <div>
                        <p className="font-bold text-lg">{pkg.name}</p>
                        <p className="text-muted-foreground text-sm">{pkg.dimensions}</p>
                      </div>
                    </div>
                    <p className="font-bold text-xl text-primary">{pkg.price}</p>
                  </label>
                ))}
              </div>
              <Button variant="flash" size="lg" className="w-full mt-8" onClick={() => setStep(2)}>
                Dalej <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          )}

          {/* Step 2: Addresses */}
          {step === 2 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Podaj adresy</h2>
              <div className="space-y-8">
                <div className="bg-card p-6 rounded-xl border border-border">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> Adres nadawcy
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Imię i nazwisko</Label>
                      <Input placeholder="Jan Kowalski" className="mt-1" />
                    </div>
                    <div>
                      <Label>Telefon</Label>
                      <Input placeholder="+48 123 456 789" className="mt-1" />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Ulica i numer</Label>
                      <Input placeholder="ul. Przykładowa 1/2" className="mt-1" />
                    </div>
                    <div>
                      <Label>Kod pocztowy</Label>
                      <Input placeholder="00-001" className="mt-1" />
                    </div>
                    <div>
                      <Label>Miasto</Label>
                      <Input placeholder="Warszawa" className="mt-1" />
                    </div>
                  </div>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-secondary" /> Adres odbiorcy
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Imię i nazwisko</Label>
                      <Input placeholder="Anna Nowak" className="mt-1" />
                    </div>
                    <div>
                      <Label>Telefon</Label>
                      <Input placeholder="+48 987 654 321" className="mt-1" />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Ulica i numer</Label>
                      <Input placeholder="ul. Docelowa 10" className="mt-1" />
                    </div>
                    <div>
                      <Label>Kod pocztowy</Label>
                      <Input placeholder="30-002" className="mt-1" />
                    </div>
                    <div>
                      <Label>Miasto</Label>
                      <Input placeholder="Kraków" className="mt-1" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <Button variant="flashOutline" size="lg" onClick={() => setStep(1)}>Wstecz</Button>
                <Button variant="flash" size="lg" className="flex-1" onClick={() => setStep(3)}>
                  Dalej <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Delivery Options */}
          {step === 3 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Wybierz opcję dostawy</h2>
              <div className="grid gap-4">
                {deliveryOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center justify-between p-6 bg-card rounded-xl border-2 border-border hover:border-primary cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <input type="radio" name="delivery" className="w-5 h-5 accent-primary" />
                      <div>
                        <p className="font-bold text-lg">{opt.name}</p>
                        <p className="text-muted-foreground text-sm">{opt.time}</p>
                      </div>
                    </div>
                    <p className="font-bold text-lg text-primary">{opt.price}</p>
                  </label>
                ))}
              </div>
              <div className="flex gap-4 mt-8">
                <Button variant="flashOutline" size="lg" onClick={() => setStep(2)}>Wstecz</Button>
                <Button variant="flash" size="lg" className="flex-1" onClick={() => setStep(4)}>
                  Dalej <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Summary */}
          {step === 4 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Podsumowanie zamówienia</h2>
              <div className="bg-card p-6 rounded-xl border border-border space-y-4">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Rozmiar paczki</span>
                  <span className="font-medium">Średnia (15,99 zł)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Opcja dostawy</span>
                  <span className="font-medium">Express (+5 zł)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Ubezpieczenie</span>
                  <span className="font-medium">W cenie</span>
                </div>
                <div className="flex justify-between py-4 text-xl font-bold">
                  <span>Razem</span>
                  <span className="text-primary">20,99 zł</span>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <Button variant="flashOutline" size="lg" onClick={() => setStep(3)}>Wstecz</Button>
                <Button variant="flash" size="lg" className="flex-1">
                  <CreditCard className="w-5 h-5" /> Przejdź do płatności
                </Button>
              </div>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SendPage;
