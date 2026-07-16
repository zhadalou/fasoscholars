import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// Utilise ton DATABASE_URL (le pooler)
const connectionString = process.env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// Tu injectes l'adapter dans le constructeur
export const prisma = new PrismaClient({ adapter });

