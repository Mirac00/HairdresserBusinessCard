import Link from "next/link";
import { Scissors, Star, Clock, Award } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

export default function Home() {
  const features = [
    {
      icon: <Scissors className="h-6 w-6 text-amber-600" />,
      title: "Profesjonalne strzyżenie",
      description: "Doświadczeni fryzjerzy z pasją do najnowszych trendów",
    },
    {
      icon: <Star className="h-6 w-6 text-amber-600" />,
      title: "Najwyższa jakość",
      description: "Używamy tylko sprawdzonych kosmetyków premium",
    },
    {
      icon: <Clock className="h-6 w-6 text-amber-600" />,
      title: "Elastyczne godziny",
      description: "Jesteśmy otwarci również w weekendy",
    },
    {
      icon: <Award className="h-6 w-6 text-amber-600" />,
      title: "15 lat doświadczenia",
      description: "Zaufało nam już ponad 10 000 klientów",
    },
  ];

  const services = [
    {
      title: "Strzyżenie damskie",
      price: "od 80 zł",
      image: "https://images.unsplash.com/photo-1493775379751-a6c3940f3cbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGhhaXJzdHlsZSUyMHNhbG9ufGVufDF8fHx8MTc3MjIxMTM2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Strzyżenie męskie",
      price: "od 60 zł",
      image: "https://images.unsplash.com/photo-1593702295094-aea22597af65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwc3R5bGluZ3xlbnwxfHx8fDE3NzIyMTEzNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Koloryzacja",
      price: "od 150 zł",
      image: "https://images.unsplash.com/photo-1712213396688-c6f2d536671f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwY29sb3JpbmclMjBzYWxvbnxlbnwxfHx8fDE3NzIyMTEzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoYWlyJTIwc2Fsb24lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzIxNTA4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Wnętrze salonu fryzjerskiego"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Witaj w Salonie Elegancja
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Twoje piękno w rękach profesjonalistów
          </p>
          <Link
            href="/kontakt"
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
          >
            Umów wizytę
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Dlaczego my?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nasze usługi</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Oferujemy szeroki zakres profesjonalnych usług fryzjerskich dla kobiet i mężczyzn
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group overflow-hidden rounded-lg shadow-lg">
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-amber-600 font-semibold">{service.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/uslugi"
              className="inline-block bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Zobacz wszystkie usługi
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-amber-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Gotowy na metamorfozę?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Zarezerwuj termin już dziś i odkryj, jak możemy podkreślić Twoje piękno
          </p>
          <Link
            href="/kontakt"
            className="inline-block bg-white text-amber-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors"
          >
            Skontaktuj się z nami
          </Link>
        </div>
      </section>
    </div>
  );
}
