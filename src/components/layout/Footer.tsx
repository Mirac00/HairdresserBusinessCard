import { Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="h-6 w-6 text-amber-500" />
              <span className="text-lg font-semibold">Salon Elegancja</span>
            </div>
            <p className="text-gray-400 text-sm">
              Profesjonalne usługi fryzjerskie dla kobiet i mężczyzn. 
              Zadbaj o swój wygląd z nami!
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Godziny otwarcia</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>Poniedziałek - Piątek: 9:00 - 19:00</p>
              <p>Sobota: 9:00 - 16:00</p>
              <p>Niedziela: Zamknięte</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Kontakt</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>ul. Piękna 15, 00-001 Warszawa</p>
              <p>Tel: +48 123 456 789</p>
              <p>Email: kontakt@salonelegancja.pl</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 Salon Elegancja. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
}
