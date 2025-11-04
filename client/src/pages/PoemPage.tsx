import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PoemData {
  [key: string]: string;
}

// Configuration des ambiances visuelles pour chaque poème
const poemThemes: Record<
  string,
  {
    bgGradient: string;
    textColor: string;
    accentColor: string;
    borderColor: string;
    description: string;
  }
> = {
  "Poème basique": {
    bgGradient: "from-blue-50 to-indigo-100",
    textColor: "text-slate-800",
    accentColor: "text-indigo-600",
    borderColor: "border-indigo-300",
    description: "L'aube d'une nouvelle journée",
  },
  "L'ombre du désir": {
    bgGradient: "from-gray-900 via-red-900 to-gray-900",
    textColor: "text-red-100",
    accentColor: "text-red-400",
    borderColor: "border-red-700",
    description: "Les ombres du désir et de la passion",
  },
  "Dernière danse": {
    bgGradient: "from-slate-800 to-slate-900",
    textColor: "text-slate-200",
    accentColor: "text-slate-400",
    borderColor: "border-slate-700",
    description: "La dernière danse avant le silence",
  },
  "Douleur intime": {
    bgGradient: "from-purple-900 to-slate-900",
    textColor: "text-purple-100",
    accentColor: "text-purple-400",
    borderColor: "border-purple-700",
    description: "La profondeur de la douleur",
  },
  "Le seum": {
    bgGradient: "from-orange-900 to-red-900",
    textColor: "text-orange-100",
    accentColor: "text-orange-400",
    borderColor: "border-orange-700",
    description: "La frustration et l'amertume",
  },
  "Pandore": {
    bgGradient: "from-amber-900 via-rose-900 to-amber-900",
    textColor: "text-amber-100",
    accentColor: "text-rose-400",
    borderColor: "border-rose-700",
    description: "La beauté divine et la tentation",
  },
  "Le divin": {
    bgGradient: "from-blue-900 via-cyan-900 to-blue-900",
    textColor: "text-cyan-100",
    accentColor: "text-cyan-400",
    borderColor: "border-cyan-700",
    description: "La spiritualité et la transcendance",
  },
  "L'hécho des souvenirs hurlants": {
    bgGradient: "from-indigo-900 to-purple-900",
    textColor: "text-indigo-100",
    accentColor: "text-indigo-400",
    borderColor: "border-indigo-700",
    description: "Les échos du passé qui résonnent",
  },
  "L'explosions intime": {
    bgGradient: "from-red-900 via-pink-900 to-red-900",
    textColor: "text-pink-100",
    accentColor: "text-pink-400",
    borderColor: "border-pink-700",
    description: "L'explosion de passion et d'intensité",
  },
  "Fanm kreyòl rasin ak limyè": {
    bgGradient: "from-green-900 via-yellow-900 to-green-900",
    textColor: "text-yellow-100",
    accentColor: "text-yellow-400",
    borderColor: "border-yellow-700",
    description: "La force et la lumière des femmes créoles",
  },
  "Le fil de l'espoir": {
    bgGradient: "from-teal-900 to-cyan-900",
    textColor: "text-teal-100",
    accentColor: "text-cyan-400",
    borderColor: "border-cyan-700",
    description: "Le fil ténu de l'espoir qui persiste",
  },
  "L'Encre de Mon Âme : Le Sacrifice Brûlant": {
    bgGradient: "from-slate-900 via-purple-900 to-slate-900",
    textColor: "text-purple-100",
    accentColor: "text-purple-400",
    borderColor: "border-purple-700",
    description: "Le sacrifice de l'écrivain",
  },
  "L'Encre de Mon Âme": {
    bgGradient: "from-slate-900 via-purple-900 to-slate-900",
    textColor: "text-purple-100",
    accentColor: "text-purple-400",
    borderColor: "border-purple-700",
    description: "L'essence de l'âme écrivaine",
  },
  "Le Quai du Cœur et le Vide": {
    bgGradient: "from-blue-900 to-slate-900",
    textColor: "text-blue-100",
    accentColor: "text-blue-400",
    borderColor: "border-blue-700",
    description: "Entre le refuge et le vide",
  },
  "L'Écran Lumière": {
    bgGradient: "from-cyan-900 to-blue-900",
    textColor: "text-cyan-100",
    accentColor: "text-cyan-400",
    borderColor: "border-cyan-700",
    description: "La lumière à travers l'écran",
  },
  "Le mensonge qui a brisé mon espoir": {
    bgGradient: "from-red-900 to-slate-900",
    textColor: "text-red-100",
    accentColor: "text-red-400",
    borderColor: "border-red-700",
    description: "Le mensonge qui détruit",
  },
  "La Peur au bord du gouffre": {
    bgGradient: "from-gray-900 to-black",
    textColor: "text-gray-200",
    accentColor: "text-gray-400",
    borderColor: "border-gray-700",
    description: "La peur face à l'abîme",
  },
  "Le Chant du Silence": {
    bgGradient: "from-slate-900 to-slate-800",
    textColor: "text-slate-200",
    accentColor: "text-slate-400",
    borderColor: "border-slate-700",
    description: "La musique du silence",
  },
  "La Route est mon poème": {
    bgGradient: "from-amber-900 to-orange-900",
    textColor: "text-amber-100",
    accentColor: "text-amber-400",
    borderColor: "border-amber-700",
    description: "Le voyage comme poésie",
  },
  "La Pluie des regrets": {
    bgGradient: "from-slate-900 to-blue-900",
    textColor: "text-slate-200",
    accentColor: "text-blue-400",
    borderColor: "border-blue-700",
    description: "La pluie qui lave les regrets",
  },
  "Mon Étoile Polaire": {
    bgGradient: "from-indigo-900 to-purple-900",
    textColor: "text-indigo-100",
    accentColor: "text-indigo-400",
    borderColor: "border-indigo-700",
    description: "Le guide dans la nuit",
  },
  "Seul dans la foule": {
    bgGradient: "from-gray-900 to-slate-900",
    textColor: "text-gray-200",
    accentColor: "text-gray-400",
    borderColor: "border-gray-700",
    description: "L'isolement au milieu des autres",
  },
  "Le Mur Invisible": {
    bgGradient: "from-slate-900 to-gray-900",
    textColor: "text-slate-200",
    accentColor: "text-slate-400",
    borderColor: "border-slate-700",
    description: "Les murs invisibles qui séparent",
  },
  "La Nuit et l'Aube": {
    bgGradient: "from-purple-900 via-pink-900 to-purple-900",
    textColor: "text-purple-100",
    accentColor: "text-pink-400",
    borderColor: "border-pink-700",
    description: "Entre la nuit et la lumière",
  },
};

export default function PoemPage() {
  const [match, params] = useRoute("/poem/:title");
  const [, setLocation] = useLocation();
  const [poems, setPoems] = useState<PoemData>({});
  const [poemList, setPoemList] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const title = params?.title ? decodeURIComponent(params.title) : "";

  useEffect(() => {
    fetch("/poems.json")
      .then((res) => res.json())
      .then((data) => {
        setPoems(data);
        const titles = Object.keys(data);
        setPoemList(titles);
        const index = titles.indexOf(title);
        setCurrentIndex(index >= 0 ? index : 0);
      });
  }, [title]);

  if (!match || !poems[title]) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-200 mb-4">
            Poème non trouvé
          </h1>
          <button
            onClick={() => setLocation("/")}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  const theme = poemThemes[title] || poemThemes["Poème basique"];
  const currentPoem = poems[title];
  const isHaitianPoem = title === "Fanm kreyòl rasin ak limyè";

  const handlePrevious = () => {
    const newIndex = (currentIndex - 1 + poemList.length) % poemList.length;
    setCurrentIndex(newIndex);
    setLocation(`/poem/${encodeURIComponent(poemList[newIndex])}`);
  };

  const handleNext = () => {
    const newIndex = (currentIndex + 1) % poemList.length;
    setCurrentIndex(newIndex);
    setLocation(`/poem/${encodeURIComponent(poemList[newIndex])}`);
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-b ${theme.bgGradient} transition-all duration-500 flex flex-col`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 md:p-8 border-b border-opacity-20">
        <button
          onClick={() => setLocation("/")}
          className={`${theme.accentColor} hover:opacity-70 transition-opacity font-poppins font-bold`}
        >
          ← Accueil
        </button>
        <h2
          className={`text-sm md:text-base ${theme.accentColor} text-center flex-1 font-lato`}
        >
          {theme.description}
        </h2>
        <div className="w-20" />
      </div>

      {/* Contenu principal */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-8">
        <div className="max-w-3xl w-full">
          {/* Titre du poème */}
          <h1
            className={`text-4xl md:text-5xl font-bold ${theme.accentColor} mb-8 text-center font-poppins`}
          >
            {title}
          </h1>

          {/* Texte du poème */}
          <div
            className={`${theme.textColor} text-lg md:text-xl leading-relaxed whitespace-pre-wrap font-lato mb-12 p-8 rounded-lg bg-black bg-opacity-20 backdrop-blur-sm border border-opacity-30 ${theme.borderColor}`}
          >
            {currentPoem}
          </div>

          {/* Signature */}
          <div className={`text-right ${theme.accentColor} text-lg font-poppins mb-8`}>
            𝕽𝖊𝖌𝖆𝖘_𝖐𝖎𝖓𝖌 𝖉𝖙𝖍
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              className={`p-3 rounded-lg ${theme.borderColor} border transition-all hover:bg-white hover:bg-opacity-10 ${theme.accentColor}`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className={`text-center ${theme.textColor} font-lato`}>
              <p className="text-sm">
                {currentIndex + 1} / {poemList.length}
              </p>
              <p className="text-xs opacity-70">{poemList[currentIndex]}</p>
            </div>

            <button
              onClick={handleNext}
              className={`p-3 rounded-lg ${theme.borderColor} border transition-all hover:bg-white hover:bg-opacity-10 ${theme.accentColor}`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={`text-center py-6 ${theme.textColor} text-sm opacity-70 font-lato`}>
        <p>Les Registres Akashiques © 2025</p>
      </div>
    </div>
  );
}
