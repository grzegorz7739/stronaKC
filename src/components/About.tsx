import { Truck, Globe, Users, Award } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Truck,
      title: "Flota pojazdów",
      description: "Ponad 2000 nowoczesnych pojazdów dostawczych w całej Polsce",
    },
    {
      icon: Globe,
      title: "Zasięg krajowy",
      description: "Dostarczamy do każdego zakątka Polski w rekordowym czasie",
    },
    {
      icon: Users,
      title: "Zespół ekspertów",
      description: "Ponad 5000 wykwalifikowanych kurierów gotowych do działania",
    },
    {
      icon: Award,
      title: "Najwyższa jakość",
      description: "Wielokrotnie nagradzana obsługa klienta i niezawodność",
    },
  ];

  return (
    <section id="o-nas" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              O nas
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mt-2 mb-6">
              Błyskawiczna dostawa to{" "}
              <span className="text-gradient">nasza misja</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              FLASH to nowoczesna firma kurierska, która rewolucjonizuje rynek dostaw
              w Polsce. Założona z pasji do perfekcji i szybkości, oferujemy usługi
              kurierskie na najwyższym poziomie. Nasza sieć pokrywa cały kraj,
              a innowacyjna technologia pozwala nam śledzić każdą przesyłkę w czasie
              rzeczywistym.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Wierzymy, że każda paczka jest ważna. Dlatego traktujemy wszystkie
              przesyłki z najwyższą starannością, zapewniając bezpieczeństwo
              i terminowość dostaw. Z nami Twoja paczka zawsze dotrze na czas.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-background rounded-2xl p-6 card-hover border border-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
