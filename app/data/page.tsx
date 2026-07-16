import { prisma } from "@/lib/prisma";
import { Search, GraduationCap, Trophy, Users, BookOpen, Award, ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

export default async function StudentResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";

  const resources = await prisma.resource.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { category: { contains: query, mode: 'insensitive' } }
      ]
    },
    orderBy: { createdAt: "desc" },
  });

  // Couleurs plus sobres et institutionnelles pour le mode clair
  const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'webinaire': return <BookOpen className="text-slate-700" size={24} />;
      case 'compétition': return <Trophy className="text-amber-600" size={24} />;
      case 'mentorat': return <Users className="text-emerald-700" size={24} />;
      case 'bourse': return <Award className="text-blue-700" size={24} />;
      default: return <GraduationCap className="text-slate-600" size={24} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 relative overflow-hidden">
      
      {/* MOTIF DE FOND SUBTIL (Grille très claire) */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.03] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto p-6 md:p-12">
        
        {/* BOUTON RETOUR MINIMALISTE */}
        <div className="mb-12">
          <Link 
            href="/" 
            className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-600 hover:text-slate-900 hover:border-slate-300 hover:shadow-sm transition-all"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Retour au portail
          </Link>
        </div>

        {/* HEADER ÉPURÉ */}
        <header className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} className="text-blue-600" /> Hub d'Excellence
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
            Ressources <span className="text-blue-700">STIM</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
            Consultez notre bibliothèque de guides institutionnels, d'opportunités de bourses et de programmes d'accompagnement.
          </p>
          
          {/* BARRE DE RECHERCHE ARCHITECTURALE */}
          <form className="mt-10 flex gap-3 max-w-2xl">
            <div className="relative flex-1 group">
              <div className="relative flex items-center bg-white border border-slate-200 rounded-2xl overflow-hidden focus-within:border-slate-400 focus-within:ring-4 focus-within:ring-slate-100 transition-all shadow-sm">
                <Search className="absolute left-4 text-slate-400 group-focus-within:text-slate-700 transition-colors" size={20} />
                <input
                  name="q"
                  defaultValue={query}
                  placeholder="Rechercher une bourse, un webinaire..."
                  className="w-full bg-transparent pl-12 pr-4 py-4 text-slate-900 placeholder-slate-400 outline-none font-medium"
                />
              </div>
            </div>
            <button type="submit" className="px-8 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-colors shadow-md hover:shadow-lg">
              Filtrer
            </button>
          </form>
        </header>

        {/* GRILLE DES RÉSULTATS : Cartes "Luxe / Clean" */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.length > 0 ? (
            resources.map((res) => (
              <div 
                key={res.id} 
                className="group relative flex flex-col justify-between p-8 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]"
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-14 w-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-white group-hover:shadow-sm transition-all duration-500">
                      {getIcon(res.category)}
                    </div>
                    <span className="px-3 py-1 text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded-full uppercase tracking-widest">
                      {res.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-xl mb-3 leading-snug group-hover:text-blue-700 transition-colors">
                    {res.title}
                  </h3>
                </div>
                
                <a 
                  href={`https://quzddapnescsnrcbicet.supabase.co/storage/v1/object/public/fasoscholar/${res.fileUrl}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative z-10 mt-8 w-full py-4 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-semibold text-center hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Ouvrir le document
                </a>
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center border border-dashed border-slate-300 rounded-3xl bg-slate-50">
              <Search className="mx-auto text-slate-400 mb-4" size={40} />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Aucun résultat trouvé</h3>
              <p className="text-slate-500 mb-6">Nous n'avons pas trouvé de ressource correspondant à "{query}".</p>
              <Link href="/student/ressources" className="text-blue-600 hover:text-blue-800 font-medium underline underline-offset-4">
                Réinitialiser la recherche
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}