import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Clock,
  CreditCard,
  Shield
} from "lucide-react";
import flashLogo from "/flash-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "Przesyłki krajowe", href: "#" },
    { name: "Przesyłki międzynarodowe", href: "#" },
    { name: "Dostawa ekspresowa", href: "#" },
    { name: "Przesyłki paletowe", href: "#" },
    { name: "Usługi dla firm", href: "#" },
    { name: "Punkty odbioru", href: "#" },
  ];

  const company = [
    { name: "O nas", href: "#o-nas" },
    { name: "Kariera", href: "#" },
    { name: "Aktualności", href: "#" },
    { name: "Partnerzy", href: "#" },
    { name: "Kontakt", href: "#" },
    { name: "FAQ", href: "#" },
  ];

  const legal = [
    { name: "Regulamin", href: "#" },
    { name: "Polityka prywatności", href: "#" },
    { name: "Warunki świadczenia usług", href: "#" },
    { name: "Reklamacje", href: "#" },
    { name: "RODO", href: "#" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
  ];

  return (
    <footer className="dark-section pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-flash-cream/10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <img src={flashLogo} alt="FLASH" className="h-10 brightness-0 invert" />
            </Link>
            <p className="text-flash-cream/70 mb-6 max-w-sm">
              FLASH to nowoczesna firma kurierska oferująca najszybsze dostawy w Polsce.
              Zaufaj nam i przekonaj się, że przesyłki mogą być proste i szybkie.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:+48123456789" className="flex items-center gap-3 text-flash-cream/70 hover:text-primary transition-colors">
                <Phone className="w-5 h-5 text-primary" />
                <span>+48 123 456 789</span>
              </a>
              <a href="mailto:kontakt@flash.pl" className="flex items-center gap-3 text-flash-cream/70 hover:text-primary transition-colors">
                <Mail className="w-5 h-5 text-primary" />
                <span>kontakt@flash.pl</span>
              </a>
              <div className="flex items-start gap-3 text-flash-cream/70">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>ul. Kurierska 1<br />00-001 Warszawa</span>
              </div>
              <div className="flex items-center gap-3 text-flash-cream/70">
                <Clock className="w-5 h-5 text-primary" />
                <span>Pon-Pt: 8:00 - 20:00</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-flash-cream mb-4">Usługi</h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-flash-cream/70 hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-flash-cream mb-4">Firma</h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-flash-cream/70 hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-flash-cream mb-4">Informacje prawne</h4>
            <ul className="space-y-3">
              {legal.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-flash-cream/70 hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 py-8 border-b border-flash-cream/10">
          <div className="flex items-center gap-2 text-flash-cream/60">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-sm">Bezpieczne płatności</span>
          </div>
          <div className="flex items-center gap-2 text-flash-cream/60">
            <CreditCard className="w-5 h-5 text-primary" />
            <span className="text-sm">VISA / Mastercard / BLIK</span>
          </div>
          <div className="flex items-center gap-2 text-flash-cream/60">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-sm">Ubezpieczenie przesyłek</span>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-flash-cream/50 text-sm">
            © {currentYear} Desgined by Kacper Ziółkowski.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="w-10 h-10 bg-flash-cream/10 rounded-full flex items-center justify-center text-flash-cream/70 hover:bg-primary hover:text-flash-cream transition-all duration-300"
                aria-label={social.name}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
