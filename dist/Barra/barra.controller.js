"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizedBarraInput = sanitizedBarraInput;
exports.findAll = findAll;
exports.findById = findById;
exports.add = add;
exports.modify = modify;
exports.remove = remove;
exports.uploadImage = uploadImage;
const orm_1 = require("../shared/db/orm");
const barra_entity_1 = require("./barra.entity");
const imageUtils_1 = require("../shared/imageUtils");
const reservaUtils_1 = require("../shared/reservaUtils");
// Helper function para evitar la evaluación al importar
const getEM = () => (0, orm_1.getORM)().em.fork();
function sanitizedBarraInput(req, res, next) {
    req.body.sanitizedInput = {
        nombreB: req.body.nombreB,
        tipoBebida: req.body.tipoBebida,
        montoB: req.body.montoB,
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
async function findAll(req, res, next) {
    try {
        // Obtener la fecha del query parameter
        const fecha = req.query.fecha;
        let barras = await getEM().find(barra_entity_1.Barra, {});
        // Si se proporciona una fecha, filtrar las barras reservadas para esa fecha
        if (fecha) {
            try {
                const barrasReservadas = await (0, reservaUtils_1.obtenerServiciosReservados)(fecha, 'barra');
                console.log('Barras reservadas para fecha', fecha, ':', barrasReservadas);
                // Filtrar las barras que no están reservadas para esa fecha
                barras = barras.filter((barra) => !barrasReservadas.includes(barra.id));
                res.status(200).json({
                    message: `Barras disponibles para la fecha ${fecha}`,
                    data: barras,
                    fechaConsultada: fecha,
                    barrasReservadas: barrasReservadas,
                });
            }
            catch (error) {
                console.error('Error al filtrar barras por fecha:', error);
                res
                    .status(200)
                    .json({ message: 'todas las barras encontradas', data: barras });
            }
        }
        else {
            res
                .status(200)
                .json({ message: 'todas las barras encontradas', data: barras });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function findById(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const barra = await getEM().findOneOrFail(barra_entity_1.Barra, id);
        res.status(200).json({ message: 'barra encontrada', data: barra });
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
        const barra = getEM().create(barra_entity_1.Barra, req.body.sanitizedInput);
        await getEM().flush();
        // Incluir URL de la imagen en la respuesta si existe
        const response = {
            message: 'barra creada',
            data: {
                ...barra,
                imageUrl: barra.foto
                    ? `http://localhost:3000/uploads/barras/${barra.foto}`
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
        const barra = await getEM().findOneOrFail(barra_entity_1.Barra, id);
        getEM().assign(barra, req.body.sanitizedInput);
        await getEM().flush();
        res.status(200).json({ message: 'barra modificada', data: barra });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function remove(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        // Primero obtener la barra para acceder a su imagen
        const barra = await getEM().findOneOrFail(barra_entity_1.Barra, id);
        // Eliminar la imagen si existe
        if (barra.foto) {
            (0, imageUtils_1.deleteImageFile)('barras', barra.foto);
        }
        // Luego eliminar la barra de la base de datos
        await getEM().removeAndFlush(barra);
        res.status(200).json({ message: 'barra borrada' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//SUBIR IMAGEN
async function uploadImage(req, res, next) {
    try {
        const id = Number.parseInt(req.params.id);
        const barra = await getEM().findOneOrFail(barra_entity_1.Barra, id);
        if (!req.file) {
            res.status(400).json({ message: 'No se subió ningún archivo' });
            return;
        }
        // Eliminar imagen anterior si existe
        const oldImage = barra.foto;
        // Actualizar la entidad con el nombre del archivo
        barra.foto = req.file.filename;
        await getEM().flush();
        // Eliminar la imagen anterior después de guardar la nueva
        if (oldImage) {
            (0, imageUtils_1.replaceImageFile)('barras', oldImage, req.file.filename);
        }
        res.status(200).json({
            message: 'Imagen subida exitosamente',
            data: {
                id: barra.id,
                foto: barra.foto,
                imageUrl: `http://localhost:3000/uploads/barras/${barra.foto}`,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//# sourceMappingURL=barra.controller.js.map