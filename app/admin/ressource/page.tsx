import { uploadResourceAction } from "@/actions/ressource.action";
import { ResourceActions } from "@/components/admin/RessourceAction";
import { prisma } from "@/lib/prisma";
import { PlusCircle, FileText, Trash2, Tag } from "lucide-react";

export default async function AdminResourcesPage() {
  const resources = await prisma.resource.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900">Gestion des Ressources</h1>
          <p className="text-slate-500">Publiez des opportunités STIM et du contenu académique.</p>
        </header>

        {/* Section Upload */}
        <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm mb-12">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <PlusCircle className="text-blue-600" /> Ajouter un contenu
          </h2>
          <form action={uploadResourceAction} className="grid md:grid-cols-2 gap-4">
            <input name="title" placeholder="Titre de l'opportunité..." className="p-3 rounded-xl border border-slate-200" required />
            <input name="category" placeholder="Catégorie (Webinaire, Mentorat, Bourse...)" className="p-3 rounded-xl border border-slate-200" required />
            <input type="file" name="file" className="p-3 rounded-xl border border-slate-200 md:col-span-2" required />
            <button type="submit" className="md:col-span-2 bg-blue-600 text-white p-3 rounded-xl font-bold hover:bg-blue-700 transition">
              Publier pour la communauté
            </button>
          </form>
        </section>

        {/* Liste des ressources existantes */}
        <section>
          <h2 className="text-xl font-bold mb-6">Contenus publiés ({resources.length})</h2>
          <div className="grid gap-4">
            {resources.map((res) => (
              <div key={res.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-slate-300 transition">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{res.title}</h3>
                    <div className="flex items-center gap-1 text-xs text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-md inline-flex">
                      <Tag size={12} /> {res.category}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <a 
                    href={`https://quzddapnescsnrcbicet.supabase.co/storage/v1/object/public/fasoscholar/${res.fileUrl}`}
                    target="_blank"
                    className="text-sm font-medium text-slate-500 hover:text-blue-600 px-3"
                  >
                    Voir
                  </a>
                  <ResourceActions id={res.id} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}