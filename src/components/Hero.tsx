import { ArrowRight, Zap, Clock, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import flashLogo from "/flash-logo.png";
import ludek from "/ludek.png";
import ludek2 from "/ludek2.png";

const Hero = () => {
  return (
    <section className="hero-gradient min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-6 animate-fade-in">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Najszybsza dostawa w Polsce</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Kurier, który{" "}
              <br />
              <span className="text-red-500">nigdy nie zwalnia</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Dostarczamy Twoje paczki szybciej niż ktokolwiek inny.
              Niezawodność, precyzja i błyskawiczna obsługa — to nasza obietnica.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button variant="flash" size="xl" asChild>
                <Link to="/nadaje">
                  Nadaj paczkę
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="flashOutline" size="xl" asChild>
                <Link to="/odbieram">
                  Śledź przesyłkę
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="flex items-center justify-center lg:justify-start gap-3 bg-card/50 backdrop-blur-sm rounded-xl p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">24h</p>
                  <p className="text-sm text-muted-foreground">Dostawa express</p>
                </div>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-3 bg-card/50 backdrop-blur-sm rounded-xl p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">100%</p>
                  <p className="text-sm text-muted-foreground">Bezpieczeństwo</p>
                </div>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-3 bg-card/50 backdrop-blur-sm rounded-xl p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">5000+</p>
                  <p className="text-sm text-muted-foreground">Punktów odbioru</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Main Image */}
              <img
                src={ludek}
                alt="FLASH Courier Service"
                className="w-100 rounded-2xl shadow-2xl animate-float"
              />
              {/* Secondary Image */}

              {/* Decorative badge */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary rounded-2xl flex items-center justify-center shadow-lg rotate-12">
                <div className="text-center -rotate-12">
                  <p className="text-primary-foreground font-extrabold text-xl">24h</p>
                  <p className="text-primary-foreground/80 text-xs">EXPRESS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
