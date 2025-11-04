import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ChevronRight, Loader2 } from "lucide-react";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [poems, setPoems] = useState<Record<string, string>>({});
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Charger les poèmes
    fetch("/poems.json")
      .then((res) => res.json())
      .then((data) => setPoems(data));
  }, []);

  const handleDoorClick = () => {
    setIsOpened(true);
    setIsLoading(true);

    // Simuler un délai de chargement
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  const handleNavigateToPoem = (title: string) => {
    setLocation(`/poem/${encodeURIComponent(title)}`);
  };

  if (!isOpened) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
        {/* Étoiles de fond */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                opacity: Math.random() * 0.7 + 0.3,
              }}
            />
          ))}
        </div>

        {/* Contenu principal */}
        <div className="relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-purple-400 mb-8 font-poppins">
            Les Registres Akashiques
          </h1>

          <p className="text-purple-200 text-lg md:text-xl mb-12 font-lato max-w-2xl mx-auto">
            Une collection de poèmes, chacun porteur de sa propre essence et de
            son univers unique.
          </p>

          {/* Porte animée */}
          <div className="flex justify-center mb-12">
            <div
              className="relative w-32 h-48 md:w-48 md:h-72 cursor-pointer group"
              onClick={handleDoorClick}
            >
              {/* Porte gauche */}
              <div
                className={`absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-amber-900 to-amber-800 border-2 border-amber-700 rounded-l-lg transition-transform duration-1000 origin-left shadow-2xl ${
                  isOpened ? "-rotate-90" : "rotate-0"
                }`}
                style={{
                  transformOrigin: "left center",
                }}
              >
                <div className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 bg-amber-600 rounded-full" />
              </div>

              {/* Porte droite */}
              <div
                className={`absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-amber-900 to-amber-800 border-2 border-amber-700 rounded-r-lg transition-transform duration-1000 origin-right shadow-2xl ${
                  isOpened ? "rotate-90" : "rotate-0"
                }`}
                style={{
                  transformOrigin: "right center",
                }}
              >
                <div className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 bg-amber-600 rounded-full" />
              </div>

              {/* Lumière intérieure */}
              {isOpened && (
                <div className="absolute inset-0 bg-gradient-to-b from-purple-400 to-transparent opacity-50 rounded-lg animate-pulse" />
              )}

              {/* Texte */}
              {!isOpened && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-sm md:text-base font-lato group-hover:scale-110 transition-transform">
                    Cliquez pour ouvrir
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Indicateur de chargement */}
          {isLoading && (
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-purple-300 rounded-full animate-spin" />
                <div className="absolute inset-2 border-4 border-transparent border-t-pink-300 rounded-full animate-spin" />
              </div>
              <p className="text-purple-300 font-lato">
                Chargement des poèmes...
              </p>
            </div>
          )}

          {/* Contenu après ouverture */}
          {isOpened && !isLoading && (
            <div className="animate-fade-in">
              <div className="mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-purple-300 mb-8 font-poppins">
                  Explorez les poèmes
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                  {Object.keys(poems).slice(0, 6).map((title) => (
                    <button
                      key={title}
                      onClick={() => handleNavigateToPoem(title)}
                      className="group relative overflow-hidden rounded-lg bg-gradient-to-br from-purple-800 to-purple-900 p-6 text-left transition-all hover:shadow-2xl hover:scale-105 border border-purple-700 hover:border-pink-400"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 opacity-0 group-hover:opacity-10 transition-opacity" />
                      <h3 className="relative text-lg font-bold text-purple-100 group-hover:text-pink-300 transition-colors font-poppins">
                        {title}
                      </h3>
                      <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 group-hover:text-pink-300 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setLocation("/poems")}
                  className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg hover:shadow-lg hover:scale-105 transition-all font-poppins"
                >
                  Voir tous les poèmes
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
