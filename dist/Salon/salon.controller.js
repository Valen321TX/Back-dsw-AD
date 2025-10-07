"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizedSalonInput = sanitizedSalonInput;
exports.findAll = findAll;
exports.findById = findById;
exports.add = add;
exports.modify = modify;
exports.remove = remove;
exports.uploadImage = uploadImage;
const salon_entity_1 = require("./salon.entity");
const orm_1 = require("../shared/db/orm");
const imageUtils_1 = require("../shared/imageUtils");
const reservaUtils_1 = require("../shared/reservaUtils");
// Helper function para evitar la evaluación al importar
const getEM = () => (0, orm_1.getORM)().em.fork();
function sanitizedSalonInput(req, res, next) {
    req.body.sanitizedInput = {
        nombre: req.body.nombre,
        estado: req.body.estado,
        montoS: req.body.montoS,
        capacidad: req.body.capacidad,
        foto: req.body.foto,
        solcitud: req.body.solicitud,
        zona: req.body.zona,
    };
    if (req.body.sanitizedInput.zona === undefined) {
        res.status(403).json({ message: 'no autorizado' });
        return;
    }
    Object.keys(req.body.sanitizedInput).forEach((key) => {
        if (req.body.sanitizedInput[key] === undefined) {
            delete req.body.sanitizedInput[key];
        }
    });
    next();
}
// getEM().getRepository(Salon); // Comentado para evitar ejecución al cargar módulo
async function findAll(req, res, next) {
    try {
        // Obtener la fecha del query parameter
        const fecha = req.query.fecha;
        let salones = await getEM().find(salon_entity_1.Salon, {});
        // Si se proporciona una fecha, filtrar los salones reservados para esa fecha
        if (fecha) {
            try {
                const salonesReservados = await (0, reservaUtils_1.obtenerServiciosReservados)(fecha, 'salon');
                console.log('Salones reservados para fecha', fecha, ':', salonesReservados);
                // Filtrar los salones que no están reservados para esa fecha
                salones = salones.filter((salon) => !salonesReservados.includes(salon.id));
                res.status(200).json({
                    message: `Salones disponibles para la fecha ${fecha}`,
                    data: salones,
                    fechaConsultada: fecha,
                    salonesReservados: salonesReservados,
                });
            }
            catch (error) {
                console.error('Error al filtrar salones por fecha:', error);
                res
                    .status(200)
                    .json({ message: 'todos los salones encontrados', data: salones });
            }
        }
        else {
            res
                .status(200)
                .json({ message: 'todos los salones encontrados', data: salones });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function findById(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const salon = await getEM().findOneOrFail(salon_entity_1.Salon, id);
        res.status(200).json({ message: 'salon encontrado', data: salon });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function add(req, res, next) {
    try {
        // Si se subió una imagen, agregar el nombre del archivo
        if (req.file) {
            req.body.sanitizedInput.foto = req.file.filename;
        }
        const salon = getEM().create(salon_entity_1.Salon, req.body.sanitizedInput);
        await getEM().flush();
        // Incluir URL de la imagen en la respuesta si existe
        const response = {
            message: 'salon creado',
            data: {
                ...salon,
                imageUrl: salon.foto
                    ? `http://localhost:3000/uploads/salones/${salon.foto}`
                    : null,
            },
        };
        res.status(201).json(response);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function modify(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const salon = await getEM().findOneOrFail(salon_entity_1.Salon, id);
        getEM().assign(salon, req.body.sanitizedInput);
        await getEM().flush();
        res.status(200).json({ message: 'salon actualizado' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function remove(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        // Primero obtener el salon para acceder a su imagen
        const salon = await getEM().findOneOrFail(salon_entity_1.Salon, id);
        // Eliminar la imagen si existe
        if (salon.foto) {
            (0, imageUtils_1.deleteImageFile)('salones', salon.foto);
        }
        // Luego eliminar el salon de la base de datos
        await getEM().removeAndFlush(salon);
        res.status(200).json({ message: 'salon borrado' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//SUBIR IMAGEN
async function uploadImage(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const salon = await getEM().findOneOrFail(salon_entity_1.Salon, id);
        if (!req.file) {
            res.status(400).json({ message: 'No se subió ningún archivo' });
            return;
        }
        // Eliminar imagen anterior si existe
        const oldImage = salon.foto;
        // Actualizar la entidad con el nombre del archivo
        salon.foto = req.file.filename;
        await getEM().flush();
        // Eliminar la imagen anterior después de guardar la nueva
        if (oldImage) {
            (0, imageUtils_1.replaceImageFile)('salones', oldImage, req.file.filename);
        }
        res.status(200).json({
            message: 'Imagen subida exitosamente',
            data: {
                id: salon.id,
                foto: salon.foto,
                imageUrl: `http://localhost:3000/uploads/salones/${salon.foto}`,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//# sourceMappingURL=salon.controller.js.map