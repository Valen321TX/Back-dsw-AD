// Script para ejecutar el seeding manualmente
import { initializeORM, getORM } from './orm';
import { seedDatabase } from './seeder';

async function runSeeder() {
  try {
    console.log('🔄 Conectando a la base de datos...');

    // Inicializar ORM
    await initializeORM();

    // Poblar la base de datos
    await seedDatabase(getORM().em.fork());

    console.log('✅ Seeding completado exitosamente');
  } catch (error) {
    console.error('❌ Error ejecutando el seeder:', error);
  } finally {
    await getORM().close();
  }
}

runSeeder();
