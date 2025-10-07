"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const orm_1 = require("./shared/db/orm");
(async () => {
    try {
        await (0, orm_1.initializeORM)();
        await (0, orm_1.syncSchema)();
        console.log('🌱 Seeding finalizado con éxito');
        await (0, orm_1.getORM)().close();
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error en el seeding:', error);
        process.exit(1);
    }
})();
//# sourceMappingURL=seed.js.map