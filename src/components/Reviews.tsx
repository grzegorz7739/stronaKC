import { Star, Quote } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Anna Kowalska",
      role: "Właścicielka sklepu online",
      content: "FLASH to najlepsza firma kurierska, z jaką współpracowałam. Moje paczki zawsze docierają na czas, a klienci są zachwyceni szybkością dostawy.",
      rating: 5,
      avatar: "AK",
    },
    {
      name: "Marcin Nowak",
      role: "E-commerce Manager",
      content: "Przeszliśmy na FLASH rok temu i nie żałujemy. Obsługa klienta na najwyższym poziomie, a aplikacja do śledzenia jest genialna.",
      rating: 5,
      avatar: "MN",
    },
    {
      name: "Katarzyna Wiśniewska",
      role: "Klientka indywidualna",
      content: "Zamówiłam paczkę i dotarła tego samego dnia! Kurier był bardzo miły i profesjonalny. Polecam każdemu!",
      rating: 5,
      avatar: "KW",
    },
    {
      name: "Piotr Zieliński",
      role: "Dyrektor logistyki",
      content: "Współpraca z FLASH znacząco poprawiła naszą logistykę. Terminowość dostaw wzrosła do 99%, a koszty spadły o 20%.",
      rating: 5,
      avatar: "PZ",
    },
    {
      name: "Magdalena Dąbrowska",
      role: "Przedsiębiorca",
      content: "Cenię sobie przejrzystość i uczciwość. W FLASH zawsze wiem, ile zapłacę i kiedy paczka dotrze. Zero niespodzianek!",
      rating: 5,
      avatar: "MD",
    },
    {
      name: "Tomasz Lewandowski",
      role: "Blogger technologiczny",
      content: "Aplikacja FLASH to wzór do naśladowania. Śledzenie w czasie rzeczywistym, powiadomienia push i intuicyjny interfejs. Brawo!",
      rating: 5,
      avatar: "TL",
    },
  ];

  return (
    <section id="odbieram" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Opinie klientów
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mt-2 mb-4">
            Co mówią nasi <span className="text-gradient">klienci</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tysiące zadowolonych klientów powierza nam swoje przesyłki każdego dnia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="bg-background rounded-2xl p-6 border border-border card-hover relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 line-clamp-4">
                "{review.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-bold text-primary">{review.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
