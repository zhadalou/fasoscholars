import { defineConfig } from '@prisma/config';
import 'dotenv/config'; // Ajout de cette ligne

export default defineConfig({
  datasource: {
    url: process.env.DIRECT_URL,
  },
  migrations: {
    // On utilise 'tsx' ici, car il gère les 'enum' sans erreur
    seed: 'npx tsx ./prisma/seed.ts',
  },
});