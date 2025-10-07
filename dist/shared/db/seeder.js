"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedDatabase = seedDatabase;
const usuario_entity_1 = require("../../Usuario/usuario.entity");
const zona_entity_1 = require("../../Zona/zona.entity");
const barra_entity_1 = require("../../Barra/barra.entity");
const dj_entity_1 = require("../../Dj/dj.entity");
const gastronomico_entity_1 = require("../../Gastronomico/gastronomico.entity");
const salon_entity_1 = require("../../Salon/salon.entity");
const bcrypt_1 = __importDefault(require("bcrypt"));
async function seedDatabase(em) {
    console.log('🌱 Iniciando seeding de la base de datos...');
    try {
        // Zonas
        let zonas = await em.find(zona_entity_1.Zona, {});
        if (zonas.length === 0) {
            zonas = await createZonas(em);
            console.log('✅ Zonas creadas');
        }
        // Usuarios
        const usuariosCount = await em.count(usuario_entity_1.Usuario);
        if (usuariosCount === 0) {
            await createUsuarios(em);
            console.log('✅ Usuarios creados');
        }
        // Barras
        const barrasCount = await em.count(barra_entity_1.Barra);
        if (barrasCount === 0) {
            await createBarras(em, zonas);
            console.log('✅ Barras creadas');
        }
        // DJs
        const djsCount = await em.count(dj_entity_1.Dj);
        if (djsCount === 0) {
            await createDjs(em, zonas);
            console.log('✅ DJs creados');
        }
        // Servicios gastronómicos
        const gastronomicosCount = await em.count(gastronomico_entity_1.Gastro);
        if (gastronomicosCount === 0) {
            await createGastronomicos(em, zonas);
            console.log('✅ Servicios gastronómicos creados');
        }
        // Salones
        const salonesCount = await em.count(salon_entity_1.Salon);
        if (salonesCount === 0) {
            await createSalones(em, zonas);
            console.log('✅ Salones creados');
        }
        await em.flush();
        console.log('🎉 Seeding completado exitosamente');
    }
    catch (error) {
        console.error('❌ Error durante el seeding:', error);
        throw error;
    }
}
async function createZonas(em) {
    const zonas = [
        { nombre: 'Centro' },
        { nombre: 'España Y Hospitales' },
        { nombre: 'Norte' },
        { nombre: 'Pichincha' },
    ];
    const zonasEntities = zonas.map((zona) => {
        const nuevaZona = new zona_entity_1.Zona();
        nuevaZona.nombre = zona.nombre;
        return nuevaZona;
    });
    zonasEntities.forEach((zona) => em.persist(zona));
    await em.flush();
    return zonasEntities;
}
async function createUsuarios(em) {
    const adminPasswordHash = await bcrypt_1.default.hash('Admin123', 10);
    const clientePasswordHash = await bcrypt_1.default.hash('Cliente123', 10);
    const admin = new usuario_entity_1.Usuario();
    admin.nombre = 'Admin';
    admin.apellido = 'Sistema';
    admin.email = 'admin@email.com';
    admin.password = adminPasswordHash;
    admin.telefono = '123456789';
    admin.nombreUsuario = 'admin';
    admin.rol = 'administrador';
    admin.img = 'admin-avatar.jpg';
    const cliente = new usuario_entity_1.Usuario();
    cliente.nombre = 'Juan';
    cliente.apellido = 'Pérez';
    cliente.email = 'juan.perez@email.com';
    cliente.password = clientePasswordHash;
    cliente.telefono = '987654321';
    cliente.nombreUsuario = 'juanperez';
    cliente.rol = 'usuario';
    cliente.img = 'cliente-avatar.jpg';
    const elChiqui = new usuario_entity_1.Usuario();
    elChiqui.nombre = 'Chiqui';
    elChiqui.apellido = 'Tapia';
    elChiqui.email = 'chiquitapia@email.com';
    elChiqui.password = adminPasswordHash;
    elChiqui.telefono = '658934678';
    elChiqui.nombreUsuario = 'elchiqui';
    elChiqui.rol = 'administrador';
    elChiqui.img = 'imagen-1756753319138-828858984.jpeg';
    em.persist(admin);
    em.persist(cliente);
    em.persist(elChiqui);
}
async function createBarras(em, zonas) {
    const barras = [
        {
            nombreB: 'Barra Normal',
            tipoBebida: 'No Alcoholicas',
            montoB: 15000,
            foto: 'imagen-1756336149721-257458667.jpg',
            zona: zonas[0], //
        },
        {
            nombreB: 'Barra Algo',
            tipoBebida: 'Bebidas Variadas',
            montoB: 8000,
            foto: 'imagen-1756337633351-742182203.jpg',
            zona: zonas[2], //
        },
        {
            nombreB: 'Barra Cheta',
            tipoBebida: 'Mixtas',
            montoB: 10000,
            foto: 'imagen-1756337656956-814533062.jpg',
            zona: zonas[1], //
        },
    ];
    barras.forEach((barraData) => {
        const barra = new barra_entity_1.Barra();
        barra.nombreB = barraData.nombreB;
        barra.tipoBebida = barraData.tipoBebida;
        barra.montoB = barraData.montoB;
        barra.foto = barraData.foto;
        barra.zona = barraData.zona;
        em.persist(barra);
    });
}
async function createDjs(em, zonas) {
    const djs = [
        {
            nombreArtistico: 'DJ Tecno',
            estado: 'Disponible',
            montoDj: 50000,
            foto: 'imagen-1756338014830-68979177.jpg',
            zona: zonas[0], //
        },
        {
            nombreArtistico: 'DJ Gordo',
            estado: 'Disponible',
            montoDj: 35000,
            foto: 'imagen-1756338054791-310753685.jpg',
            zona: zonas[2], //
        },
        {
            nombreArtistico: 'DJ Cheto',
            estado: 'Disponible',
            montoDj: 40000,
            foto: 'imagen-1756338172280-8884904.jpg',
            zona: zonas[1], //
        },
    ];
    djs.forEach((djData) => {
        const dj = new dj_entity_1.Dj();
        dj.nombreArtistico = djData.nombreArtistico;
        dj.estado = djData.estado;
        dj.montoDj = djData.montoDj;
        dj.foto = djData.foto;
        dj.zona = djData.zona;
        em.persist(dj);
    });
}
async function createGastronomicos(em, zonas) {
    const gastronomicos = [
        {
            nombreG: 'Cocina Gourmet',
            tipoComida: 'Internacional',
            montoG: 25000,
            foto: 'imagen-1756337829726-897326136.jpg',
            zona: zonas[0], //
        },
        {
            nombreG: 'Algun Nombre',
            tipoComida: 'Mariscos',
            montoG: 12000,
            foto: 'imagen-1756337886426-549531815.jpg',
            zona: zonas[2], //
        },
        {
            nombreG: 'Parrilla',
            tipoComida: 'Parrilla',
            montoG: 18000,
            foto: 'imagen-1756337966037-5436715.jpg',
            zona: zonas[1], //
        },
    ];
    gastronomicos.forEach((gastroData) => {
        const gastro = new gastronomico_entity_1.Gastro();
        gastro.nombreG = gastroData.nombreG;
        gastro.tipoComida = gastroData.tipoComida;
        gastro.montoG = gastroData.montoG;
        gastro.foto = gastroData.foto;
        gastro.zona = gastroData.zona;
        em.persist(gastro);
    });
}
async function createSalones(em, zonas) {
    const salones = [
        {
            nombre: 'Salón VIP',
            estado: 'Disponible',
            montoS: 100000,
            capacidad: 50,
            foto: 'salon-vip.jpg',
            zona: zonas[0], //
        },
        {
            nombre: 'Salón Principal',
            estado: 'Disponible',
            montoS: 60000,
            capacidad: 150,
            foto: 'salon-principal.jpg',
            zona: zonas[2], //
        },
        {
            nombre: 'Salón Terraza',
            estado: 'Disponible',
            montoS: 80000,
            capacidad: 80,
            foto: 'salon-terraza.jpg',
            zona: zonas[1], //
        },
    ];
    salones.forEach((salonData) => {
        const salon = new salon_entity_1.Salon();
        salon.nombre = salonData.nombre;
        salon.estado = salonData.estado;
        salon.montoS = salonData.montoS;
        salon.capacidad = salonData.capacidad;
        salon.foto = salonData.foto;
        salon.zona = salonData.zona;
        em.persist(salon);
    });
}
//# sourceMappingURL=seeder.js.map