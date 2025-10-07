"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Script para ejecutar el seeding manualmente
const orm_1 = require("./orm");
const seeder_1 = require("./seeder");
async function runSeeder() {
    try {
        console.log('🔄 Conectando a la base de datos...');
        // Inicializar ORM
        await (0, orm_1.initializeORM)();
        // Poblar la base de datos
        await (0, seeder_1.seedDatabase)((0, orm_1.getORM)().em.fork());
        console.log('✅ Seeding completado exitosamente');
    }
    catch (error) {
        console.error('❌ Error ejecutando el seeder:', error);
    }
    finally {
        await (0, orm_1.getORM)().close();
    }
}
runSeeder();
//# sourceMappingURL=runSeeder.js.map