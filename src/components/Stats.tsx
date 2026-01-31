import { TrendingUp, Package, MapPin, Star } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      icon: Package,
      value: "10M+",
      label: "Dostarczonych paczek",
      description: "rocznie w całej Polsce",
    },
    {
      icon: MapPin,
      value: "5000+",
      label: "Punktów odbioru",
      description: "w każdym mieście",
    },
    {
      icon: TrendingUp,
      value: "99.8%",
      label: "Terminowych dostaw",
      description: "gwarancja jakości",
    },
    {
      icon: Star,
      value: "4.9/5",
      label: "Ocena klientów",
      description: "na podstawie 50k+ opinii",
    },
  ];

  return (
    <section className="py-20 dark-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Statystyki
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mt-2 mb-4 text-flash-cream">
            Liczby mówią same za siebie
          </h2>
          <p className="text-flash-cream/70 max-w-2xl mx-auto">
            Zaufanie milionów klientów i niezawodność potwierdzona wynikami
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="relative group"
            >
              <div className="bg-flash-dark/50 border border-flash-cream/10 rounded-2xl p-8 text-center transition-all duration-300 hover:border-primary/50 hover:bg-flash-dark/70">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-4xl md:text-5xl font-extrabold text-flash-cream mb-2">
                  {stat.value}
                </p>
                <p className="font-semibold text-flash-cream mb-1">{stat.label}</p>
                <p className="text-sm text-flash-cream/60">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
