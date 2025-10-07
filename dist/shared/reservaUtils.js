"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerServiciosReservados = obtenerServiciosReservados;
exports.convertirFecha = convertirFecha;
const orm_1 = require("./db/orm");
const solicitud_entity_1 = require("../Solicitud/solicitud.entity");
// Helper function para evitar la evaluación al importar
const getEM = () => (0, orm_1.getORM)().em.fork();
/**
 * Obtiene los IDs de servicios reservados para una fecha específica
 * @param fecha Fecha en formato DD/MM/YYYY
 * @param tipoServicio Tipo de servicio: 'dj', 'salon', 'barra', 'gastronomico'
 * @returns Array de IDs de servicios reservados
 */
async function obtenerServiciosReservados(fecha, tipoServicio) {
    try {
        // Convertir fecha del formato DD/MM/YYYY a Date
        const [day, month, year] = fecha.split('/');
        const fechaBusqueda = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        // Normalizar la fecha para buscar todo el día
        const fechaInicio = new Date(fechaBusqueda);
        fechaInicio.setHours(0, 0, 0, 0);
        const fechaFin = new Date(fechaBusqueda);
        fechaFin.setHours(23, 59, 59, 999);
        // Construir el filtro dinámicamente
        const filtro = {
            fechaEvento: {
                $gte: fechaInicio,
                $lte: fechaFin,
            },
        };
        // Agregar filtro para que el servicio no sea null
        filtro[tipoServicio] = { $ne: null };
        // Buscar solicitudes que coincidan con la fecha del evento y tengan el servicio especificado
        const solicitudes = await getEM().find(solicitud_entity_1.Solicitud, filtro, {
            populate: [tipoServicio],
        });
        // Extraer los IDs de los servicios reservados
        const idsReservados = [];
        for (const solicitud of solicitudes) {
            const servicio = solicitud[tipoServicio];
            if (servicio && servicio.id) {
                idsReservados.push(servicio.id);
            }
        }
        return idsReservados;
    }
    catch (error) {
        console.error(`Error al obtener servicios reservados para ${tipoServicio}:`, error);
        return [];
    }
}
/**
 * Convierte una fecha de string DD/MM/YYYY a Date
 * @param fechaString Fecha en formato DD/MM/YYYY
 * @returns Date object
 */
function convertirFecha(fechaString) {
    const [day, month, year] = fechaString.split('/');
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
}
//# sourceMappingURL=reservaUtils.js.map