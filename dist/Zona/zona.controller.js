"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizedZonaInput = sanitizedZonaInput;
exports.findAll = findAll;
exports.findById = findById;
exports.add = add;
exports.modify = modify;
exports.remove = remove;
const zona_entity_1 = require("./zona.entity");
const orm_1 = require("../shared/db/orm");
// Helper function para evitar la evaluación al importar
const getEM = () => (0, orm_1.getORM)().em.fork();
function sanitizedZonaInput(req, res, next) {
    req.body.sanitizedInput = {
        nombre: req.body.nombre,
    };
    Object.keys(req.body.sanitizedInput).forEach((key) => {
        if (req.body.sanitizedInput[key] === undefined) {
            delete req.body.sanitizedInput[key];
        }
    });
    next();
}
//getEM().getRepository(Zona);
async function findAll(req, res) {
    try {
        const Zonas = await getEM().find(zona_entity_1.Zona, {}, { populate: ['dj', 'salon', 'barra', 'gastro'] });
        res
            .status(200)
            .json({ message: 'todas las zonas encontradas', data: Zonas });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function findById(req, res) {
    try {
        const id = Number.parseInt(req.params.id);
        const zona = await getEM().findOneOrFail(zona_entity_1.Zona, id);
        res.status(200).json({ message: 'zona encontrada', data: zona });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function add(req, res) {
    try {
        const zona = getEM().create(zona_entity_1.Zona, req.body.sanitizedInput);
        await getEM().flush();
        res.status(201).json({ message: 'zona creada', data: zona });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function modify(req, res) {
    try {
        const id = Number.parseInt(req.params.id);
        const zona = await getEM().findOneOrFail(zona_entity_1.Zona, id);
        getEM().assign(zona, req.body.sanitizedInput);
        await getEM().flush();
        res.status(200).json({ message: 'zona modificada', data: zona });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function remove(req, res) {
    try {
        const id = Number.parseInt(req.params.id);
        const zona = getEM().getReference(zona_entity_1.Zona, id);
        await getEM().removeAndFlush(zona);
        res.status(200).json({ message: 'Zona borrada' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//# sourceMappingURL=zona.controller.js.map