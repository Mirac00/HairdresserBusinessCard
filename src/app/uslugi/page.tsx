import { Scissors, Palette, Sparkles, Waves } from "lucide-react";

export default function Services() {
  const serviceCategories = [
    {
      icon: <Scissors className="h-8 w-8" />,
      title: "Strzyżenie",
      services: [
        { name: "Strzyżenie damskie", description: "Kreatywne cięcia dostosowane do typu włosów" },
        { name: "Strzyżenie męskie", description: "Klasyczne i nowoczesne fryzury męskie" },
        { name: "Strzyżenie dziecięce", description: "Przyjazna atmosfera dla najmłodszych" },
        { name: "Modelowanie i stylizacja", description: "Układanie włosów na każdą okazję" },
      ],
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Koloryzacja",
      services: [
        { name: "Farbowanie", description: "Profesjonalna koloryzacja włosów" },
        { name: "Pasemka", description: "Baleyage, sombre, ombre" },
        { name: "Refleksy", description: "Delikatne rozjaśnienia" },
        { name: "Tonowanie", description: "Nadanie włosom pięknego odcienia" },
      ],
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "Pielęgnacja",
      services: [
        { name: "Regeneracja", description: "Głębokie odżywienie i rewitalizacja" },
        { name: "Keratynowe prostowanie", description: "Gładkie i lśniące włosy" },
        { name: "Botox na włosy", description: "Intensywna kuracja odmładzająca" },
        { name: "Ampułki odżywcze", description: "Skoncentrowane składniki aktywne" },
      ],
    },
    {
      icon: <Waves className="h-8 w-8" />,
      title: "Trwała i styling",
      services: [
        { name: "Trwała ondulacja", description: "Naturalne loki na długo" },
        { name: "Upięcia okolicznościowe", description: "Eleganckie fryzury na wesela i eventy" },
        { name: "Stylizacja ślubna", description: "Kompleksowa obsługa Panny Młodej" },
        { name: "Przedłużanie włosów", description: "Naturalne zagęszczenie i wydłużenie" },
      ],
    },
  ];

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Nasze usługi</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferujemy kompleksowe usługi fryzjerskie z wykorzystaniem 
            najlepszych kosmetyków i najnowszych technik
          </p>
        </div>

        {/* Service Categories */}
        <div className="space-y-16">
          {serviceCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-6">
                <div className="flex items-center gap-4">
                  {category.icon}
                  <h2 className="text-2xl font-bold">{category.title}</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.services.map((service, idx) => (
                    <div key={idx} className="border-l-4 border-amber-500 pl-4">
                      <h3 className="font-semibold text-lg mb-1">{service.name}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Konsultacja zawsze gratis!</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold mb-3">Co nas wyróżnia?</h3>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Indywidualne podejście do każdego klienta</li>
                <li>✓ Profesjonalne konsultacje</li>
                <li>✓ Produkty najwyższej jakości</li>
                <li>✓ Ciągłe szkolenia naszych fryzjerów</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Używamy produktów marek:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• L'Oréal Professionnel</li>
                <li>• Wella Professionals</li>
                <li>• Schwarzkopf Professional</li>
                <li>• Kerastase</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
