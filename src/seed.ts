import { initializeORM, syncSchema, getORM } from './shared/db/orm';

(async () => {
  try {
    await initializeORM();
    await syncSchema();
    console.log('🌱 Seeding finalizado con éxito');
    await getORM().close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error en el seeding:', error);
    process.exit(1);
  }
})();
