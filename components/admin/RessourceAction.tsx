'use client';

import { deleteResourceAction } from "@/actions/ressource.action";
import { Button } from "@/components/ui/Button";
import { Trash2 } from "lucide-react";
import { useTransition } from "react";

export function ResourceActions({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette ressource ?")) {
      startTransition(async () => {
        try {
          await deleteResourceAction(id);
        } catch (e) {
          alert("Erreur lors de la suppression");
        }
      });
    }
  };

  return (
    <Button 
      onClick={handleDelete} 
      size="sm" 
      variant="ghost"
      className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full"
      isLoading={isPending}
      title="Supprimer la ressource"
    >
      <Trash2 size={16} />
    </Button>
  );
}