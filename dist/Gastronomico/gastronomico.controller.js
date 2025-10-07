"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizedGastronomicoInput = sanitizedGastronomicoInput;
exports.findAll = findAll;
exports.findById = findById;
exports.add = add;
exports.modify = modify;
exports.remove = remove;
exports.uploadImage = uploadImage;
const gastronomico_entity_1 = require("./gastronomico.entity");
const orm_1 = require("../shared/db/orm");
const imageUtils_1 = require("../shared/imageUtils");
const reservaUtils_1 = require("../shared/reservaUtils");
// Helper function para evitar la evaluación al importar
const getEM = () => (0, orm_1.getORM)().em.fork();
function sanitizedGastronomicoInput(req, res, next) {
    req.body.sanitizedInput = {
        nombreG: req.body.nombreG,
        tipoComida: req.body.tipoComida,
        montoG: req.body.montoG,
        foto: req.body.foto,
        solicitud: req.body.solicitud,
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
// getEM().getRepository(Gastro); // Comentado para evitar ejecución al cargar módulo
async function findAll(req, res, next) {
    try {
        // Obtener la fecha del query parameter
        const fecha = req.query.fecha;
        let gastronom = await getEM().find(gastronomico_entity_1.Gastro, {});
        // Si se proporciona una fecha, filtrar los servicios gastronómicos reservados para esa fecha
        if (fecha) {
            try {
                const gastronomicosReservados = await (0, reservaUtils_1.obtenerServiciosReservados)(fecha, 'gastronomico');
                console.log('Servicios gastronómicos reservados para fecha', fecha, ':', gastronomicosReservados);
                // Filtrar los servicios gastronómicos que no están reservados para esa fecha
                gastronom = gastronom.filter((gastro) => !gastronomicosReservados.includes(gastro.id));
                res.status(200).json({
                    message: `Servicios gastronómicos disponibles para la fecha ${fecha}`,
                    data: gastronom,
                    fechaConsultada: fecha,
                    gastronomicosReservados: gastronomicosReservados,
                });
            }
            catch (error) {
                console.error('Error al filtrar servicios gastronómicos por fecha:', error);
                res.status(200).json({
                    message: 'Todas los gastronomicos encontrados',
                    data: gastronom,
                });
            }
        }
        else {
            res.status(200).json({
                message: 'Todas los gastronomicos encontrados',
                data: gastronom,
            });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function findById(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const gastro = await getEM().findOneOrFail(gastronomico_entity_1.Gastro, id);
        res.status(200).json({ message: 'gastronomico encontrado', data: gastro });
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
        const gastro = getEM().create(gastronomico_entity_1.Gastro, req.body.sanitizedInput);
        await getEM().flush();
        // Incluir URL de la imagen en la respuesta si existe
        const response = {
            message: 'gastronomico creado',
            data: {
                ...gastro,
                imageUrl: gastro.foto
                    ? `http://localhost:3000/uploads/gastronomicos/${gastro.foto}`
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
        const gastro = await getEM().findOneOrFail(gastronomico_entity_1.Gastro, id);
        getEM().assign(gastro, req.body.sanitizedInput);
        await getEM().flush();
        res.status(200).json({ message: 'gastronomico actualizado' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function remove(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        // Primero obtener el gastronomico para acceder a su imagen
        const gastro = await getEM().findOneOrFail(gastronomico_entity_1.Gastro, id);
        // Eliminar la imagen si existe
        if (gastro.foto) {
            (0, imageUtils_1.deleteImageFile)('gastronomicos', gastro.foto);
        }
        // Luego eliminar el gastronomico de la base de datos
        await getEM().removeAndFlush(gastro);
        res.status(200).json({ message: 'gastronomico borrado' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//SUBIR IMAGEN
async function uploadImage(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const gastro = await getEM().findOneOrFail(gastronomico_entity_1.Gastro, id);
        if (!req.file) {
            res.status(400).json({ message: 'No se subió ningún archivo' });
            return;
        }
        // Eliminar imagen anterior si existe
        const oldImage = gastro.foto;
        // Actualizar la entidad con el nombre del archivo
        gastro.foto = req.file.filename;
        await getEM().flush();
        // Eliminar la imagen anterior después de guardar la nueva
        if (oldImage) {
            (0, imageUtils_1.replaceImageFile)('gastronomicos', oldImage, req.file.filename);
        }
        res.status(200).json({
            message: 'Imagen subida exitosamente',
            data: {
                id: gastro.id,
                foto: gastro.foto,
                imageUrl: `http://localhost:3000/uploads/gastronomicos/${gastro.foto}`,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//# sourceMappingURL=gastronomico.controller.js.map