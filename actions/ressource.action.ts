"use server";

import { prisma } from "@/lib/prisma";
import { uploadFileToS3 } from "@/lib/storage";
import { revalidatePath } from "next/cache";

export async function uploadResourceAction(formData: FormData) {
  const file = formData.get("file") as File;
  const title = formData.get("title") as string;
  const category = formData.get("category") as string;

  if (!file || !title || !category) {
    throw new Error("Tous les champs sont obligatoires");
  }

  // 1. Upload vers S3
  const fileKey = await uploadFileToS3(file, `public-docs/${Date.now()}-${file.name}`, file.type);

  // 2. Sauvegarde dans la table Resource
  await prisma.resource.create({
    data: { 
      title, 
      category, 
      fileUrl: fileKey 
    }
  });

  // 3. Rafraîchir la page pour voir le nouveau document
  revalidatePath("/admin/ressources");
}



export async function deleteResourceAction(resourceId: string) {
  // Optionnel : vérifie ici si l'utilisateur est bien ADMIN
  
  await prisma.resource.delete({
    where: { id: resourceId }
  });

  revalidatePath("/admin/ressources");
}