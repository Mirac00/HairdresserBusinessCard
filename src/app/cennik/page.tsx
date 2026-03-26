import Link from "next/link";
import { Check } from "lucide-react";

export default function Pricing() {
  const pricingCategories = [
    {
      title: "Strzyżenie",
      services: [
        { name: "Strzyżenie damskie krótkie", price: "80 zł" },
        { name: "Strzyżenie damskie średnie", price: "90 zł" },
        { name: "Strzyżenie damskie długie", price: "100 zł" },
        { name: "Strzyżenie męskie", price: "60 zł" },
        { name: "Strzyżenie dziecięce (do 12 lat)", price: "45 zł" },
        { name: "Podcinanie końcówek", price: "40 zł" },
        { name: "Modelowanie / Stylizacja", price: "50 zł" },
      ],
    },
    {
      title: "Koloryzacja",
      services: [
        { name: "Farbowanie całości krótkie", price: "150 zł" },
        { name: "Farbowanie całości średnie", price: "180 zł" },
        { name: "Farbowanie całości długie", price: "220 zł" },
        { name: "Pasemka krótkie", price: "200 zł" },
        { name: "Pasemka średnie", price: "250 zł" },
        { name: "Pasemka długie", price: "300 zł" },
        { name: "Baleyage / Ombre", price: "od 280 zł" },
        { name: "Tonowanie", price: "80 zł" },
        { name: "Farbowanie brody", price: "40 zł" },
      ],
    },
    {
      title: "Pielęgnacja",
      services: [
        { name: "Regeneracja włosów", price: "60 zł" },
        { name: "Keratynowe prostowanie", price: "od 300 zł" },
        { name: "Botox na włosy", price: "150 zł" },
        { name: "Ampułka odżywcza", price: "30 zł" },
        { name: "Maska regenerująca", price: "40 zł" },
        { name: "Laminowanie włosów", price: "120 zł" },
      ],
    },
    {
      title: "Trwała i styling",
      services: [
        { name: "Trwała ondulacja", price: "od 180 zł" },
        { name: "Upięcie okolicznościowe", price: "150 zł" },
        { name: "Próbne upięcie ślubne", price: "120 zł" },
        { name: "Upięcie ślubne", price: "250 zł" },
        { name: "Przedłużanie włosów - konsultacja", price: "bezpłatnie" },
        { name: "Przedłużanie włosów (za pasmo)", price: "od 15 zł" },
      ],
    },
  ];

  const packages = [
    {
      name: "Pakiet podstawowy",
      description: "Idealny na szybką odświeżenie wyglądu",
      price: "120 zł",
      features: [
        "Strzyżenie",
        "Mycie i odżywienie",
        "Modelowanie",
      ],
    },
    {
      name: "Pakiet premium",
      description: "Kompleksowa pielęgnacja i stylizacja",
      price: "280 zł",
      features: [
        "Strzyżenie",
        "Koloryzacja lub pasemka",
        "Keratynowa regeneracja",
        "Modelowanie i stylizacja",
      ],
      featured: true,
    },
    {
      name: "Pakiet ślubny",
      description: "Wszystko czego potrzebujesz na wielki dzień",
      price: "450 zł",
      features: [
        "Konsultacja i próbne upięcie",
        "Upięcie ślubne w dniu ślubu",
        "Makijaż ślubny",
        "Dojazd do klienta (w promieniu 20km)",
      ],
    },
  ];

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Cennik</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transparentne ceny, profesjonalna obsługa, najwyższa jakość usług
          </p>
        </div>

        {/* Standard Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {pricingCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6 text-amber-600">{category.title}</h2>
              <div className="space-y-3">
                {category.services.map((service, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                    <span className="text-gray-700">{service.name}</span>
                    <span className="font-semibold text-gray-900">{service.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Packages */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Pakiety promocyjne</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`rounded-lg p-8 ${
                  pkg.featured
                    ? "bg-amber-600 text-white shadow-2xl scale-105 relative"
                    : "bg-white shadow-lg"
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-800 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Polecamy
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className={`text-sm mb-4 ${pkg.featured ? "text-amber-100" : "text-gray-600"}`}>
                  {pkg.description}
                </p>
                <div className="text-4xl font-bold mb-6">{pkg.price}</div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className={`h-5 w-5 flex-shrink-0 ${pkg.featured ? "text-amber-200" : "text-amber-600"}`} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/kontakt"
                  className={`block text-center py-3 rounded-lg font-semibold transition-colors ${
                    pkg.featured
                      ? "bg-white text-amber-600 hover:bg-gray-100"
                      : "bg-amber-600 text-white hover:bg-amber-700"
                  }`}
                >
                  Umów wizytę
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <h3 className="text-xl font-bold mb-4">Informacje dodatkowe</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
            <div>
              <p className="font-semibold text-gray-900 mb-2">Konsultacja gratis</p>
              <p>Każda wizyta poprzedzona jest bezpłatną konsultacją z fryzjerem</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-2">Rabat dla stałych klientów</p>
              <p>Przy 5. wizycie otrzymujesz 10% zniżki na wszystkie usługi</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-2">Karta podarunkowa</p>
              <p>Idealna na prezent - dostępna w dowolnej kwocie</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
