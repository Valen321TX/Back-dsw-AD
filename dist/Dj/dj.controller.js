"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizedDjInput = sanitizedDjInput;
exports.findAll = findAll;
exports.findById = findById;
exports.add = add;
exports.modify = modify;
exports.remove = remove;
exports.uploadImage = uploadImage;
const dj_entity_1 = require("./dj.entity");
const orm_1 = require("../shared/db/orm");
const imageUtils_1 = require("../shared/imageUtils");
const reservaUtils_1 = require("../shared/reservaUtils");
// Helper function para evitar la evaluación al importar
const getEM = () => (0, orm_1.getORM)().em.fork();
function sanitizedDjInput(req, res, next) {
    try {
        req.body.sanitizedInput = {
            nombreArtistico: req.body.nombreArtistico,
            estado: req.body.estado,
            montoDj: req.body.montoDj,
            foto: req.body.foto,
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
    catch (error) {
        next(error);
    }
}
async function findAll(req, res, next) {
    try {
        console.log('findAll llamado');
        // Obtener la fecha del query parameter
        const fecha = req.query.fecha;
        let djs = await getEM().find(dj_entity_1.Dj, {});
        console.log('Found DJs:', djs);
        // Si se proporciona una fecha, filtrar los DJs reservados para esa fecha
        if (fecha) {
            try {
                const djsReservados = await (0, reservaUtils_1.obtenerServiciosReservados)(fecha, 'dj');
                console.log('DJs reservados para fecha', fecha, ':', djsReservados);
                // Filtrar los DJs que no están reservados para esa fecha
                djs = djs.filter((dj) => !djsReservados.includes(dj.id));
                res.status(200).json({
                    message: `DJs disponibles para la fecha ${fecha}`,
                    data: djs,
                    fechaConsultada: fecha,
                    djsReservados: djsReservados,
                });
            }
            catch (error) {
                console.error('Error al filtrar DJs por fecha:', error);
                res
                    .status(200)
                    .json({ message: 'todos los dj encontrados', data: djs });
            }
        }
        else {
            res.status(200).json({ message: 'todos los dj encontrados', data: djs });
        }
    }
    catch (error) {
        next(error);
    }
}
async function findById(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const dj = await getEM().findOneOrFail(dj_entity_1.Dj, { id });
        res.status(200).json({ message: 'dj encontrado', data: dj });
    }
    catch (error) {
        next(error);
    }
}
async function add(req, res, next) {
    try {
        // Si se subió una imagen, agregar el nombre del archivo
        if (req.file) {
            req.body.sanitizedInput.foto = req.file.filename;
        }
        const dj = getEM().create(dj_entity_1.Dj, req.body.sanitizedInput);
        await getEM().flush();
        // Incluir URL de la imagen en la respuesta si existe
        const response = {
            message: 'dj creado',
            data: {
                ...dj,
                imageUrl: dj.foto
                    ? `http://localhost:3000/uploads/djs/${dj.foto}`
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
        const dj = await getEM().findOneOrFail(dj_entity_1.Dj, { id });
        getEM().assign(dj, req.body.sanitizedInput);
        await getEM().flush();
        res.status(200).json({ message: 'DJ actualizado', data: dj });
    }
    catch (error) {
        next(error);
    }
}
async function remove(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        // Primero obtener el DJ para acceder a su imagen
        const dj = await getEM().findOneOrFail(dj_entity_1.Dj, { id });
        // Eliminar la imagen si existe
        if (dj.foto) {
            (0, imageUtils_1.deleteImageFile)('djs', dj.foto);
        }
        // Luego eliminar el DJ de la base de datos
        await getEM().removeAndFlush(dj);
        res.status(200).json({ message: 'DJ eliminado' });
    }
    catch (error) {
        next(error);
    }
}
//SUBIR IMAGEN
async function uploadImage(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const dj = await getEM().findOneOrFail(dj_entity_1.Dj, { id });
        if (!req.file) {
            res.status(400).json({ message: 'No se subió ningún archivo' });
            return;
        }
        // Eliminar imagen anterior si existe
        const oldImage = dj.foto;
        // Actualizar la entidad con el nombre del archivo
        dj.foto = req.file.filename;
        await getEM().flush();
        // Eliminar la imagen anterior después de guardar la nueva
        if (oldImage) {
            (0, imageUtils_1.replaceImageFile)('djs', oldImage, req.file.filename);
        }
        res.status(200).json({
            message: 'Imagen subida exitosamente',
            data: {
                id: dj.id,
                foto: dj.foto,
                imageUrl: `http://localhost:3000/uploads/djs/${dj.foto}`,
            },
        });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=dj.controller.js.map