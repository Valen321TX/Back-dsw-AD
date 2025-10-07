"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAll = findAll;
exports.findById = findById;
exports.add = add;
exports.modify = modify;
exports.remove = remove;
exports.verifyUser = verifyUser;
exports.logout = logout;
exports.verifyAndGetProfile = verifyAndGetProfile;
exports.uploadImage = uploadImage;
const usuario_entity_1 = require("./usuario.entity");
const orm_1 = require("../shared/db/orm");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jwt_1 = require("../shared/jwt");
const imageUtils_1 = require("../shared/imageUtils");
// Helper function para evitar la evaluación al importar
const getEM = () => (0, orm_1.getORM)().em.fork();
//GET ALL
async function findAll(req, res) {
    try {
        const usuarios = await getEM().find(usuario_entity_1.Usuario, {});
        res.status(200).json({ message: 'finded all usuarios', data: usuarios });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//GET BY ID
async function findById(req, res) {
    try {
        const id = Number.parseInt(req.params.id);
        const usuario = await getEM().findOneOrFail(usuario_entity_1.Usuario, id);
        res.status(200).json({ message: 'finded usuario', data: usuario });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//VALIDAR SI ESTA LOGUEADO Y OBTENER SU PERFIL
async function verifyAndGetProfile(req, res) {
    try {
        if (!req.user?.id || isNaN(req.user.id)) {
            res.status(401).json({ message: 'Token inválido - ID no válido' });
            return;
        }
        const usuario = await getEM().findOneOrFail(usuario_entity_1.Usuario, req.user.id);
        res.status(200).json({
            message: 'Token válido',
            user: {
                id: usuario.id,
                email: usuario.email,
                username: usuario.nombreUsuario,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                rol: usuario.rol,
                img: usuario.img,
                imageUrl: usuario.img
                    ? `http://localhost:3000/uploads/usuarios/${usuario.img}`
                    : null,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//VALIDAR USUARIO EN EL LOGIN Y GENERAR TOKEN
async function verifyUser(req, res) {
    try {
        const mail = req.body.email;
        const password = req.body.password;
        if (!mail || !password) {
            res.status(400).json({ message: 'Email y contraseña son requeridos' });
        }
        const usuario = await getEM().findOne(usuario_entity_1.Usuario, { email: mail });
        if (!usuario) {
            res.status(404).json({ message: 'Usuario no encontrado' });
        }
        else {
            const isPasswordValid = await bcrypt_1.default.compare(password, usuario.password);
            if (!isPasswordValid) {
                res.status(400).json({ message: 'Contraseña incorrecta' });
            }
            const token = await (0, jwt_1.createToken)({
                id: usuario.id,
                email: usuario.email,
                username: usuario.nombreUsuario,
                rol: usuario.rol,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                img: usuario.img,
            });
            res.cookie('token', token, { httpOnly: true });
            res.status(200).json({
                message: 'Usuario found',
                email: usuario.email,
                username: usuario.nombreUsuario,
                id: usuario.id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                img: usuario.img,
                imageUrl: usuario.img
                    ? `http://localhost:3000/uploads/usuarios/${usuario.img}`
                    : null,
                rol: usuario.rol,
            });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//AÑADIR USUARIO
async function add(req, res) {
    try {
        const usuario = getEM().create(usuario_entity_1.Usuario, req.body.sanitizedInput);
        await getEM().flush();
        res
            .status(200)
            .json({ message: 'Usuario created succesfully', data: usuario });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//MODIFICAR USUARIO
async function modify(req, res) {
    try {
        const id = Number.parseInt(req.params.id);
        const usuario = await getEM().findOneOrFail(usuario_entity_1.Usuario, id);
        getEM().assign(usuario, req.body.sanitizedInput);
        await getEM().flush();
        // Respuesta con datos completos del usuario actualizado
        res.status(200).json({
            message: 'Usuario updated',
            data: {
                id: usuario.id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                email: usuario.email,
                telefono: usuario.telefono,
                nombreUsuario: usuario.nombreUsuario,
                rol: usuario.rol,
                img: usuario.img,
                imageUrl: usuario.img
                    ? `http://localhost:3000/uploads/usuarios/${usuario.img}`
                    : null,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//BORRAR USUARIO
async function remove(req, res) {
    try {
        const id = Number.parseInt(req.params.id);
        // Primero obtener el usuario para acceder a su imagen
        const usuario = await getEM().findOneOrFail(usuario_entity_1.Usuario, id);
        // Eliminar la imagen si existe
        if (usuario.img) {
            (0, imageUtils_1.deleteImageFile)('usuarios', usuario.img);
        }
        // Luego eliminar el usuario de la base de datos
        await getEM().removeAndFlush(usuario);
        res.status(200).json({ message: 'Usuario borrado' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//LOGOUT
async function logout(req, res) {
    res.cookie('token', '', {
        expires: new Date(0),
    });
    res.status(200).json({ message: 'Logout exitoso' });
}
//SUBIR IMAGEN
async function uploadImage(req, res) {
    try {
        const id = Number.parseInt(req.params.id);
        const usuario = await getEM().findOneOrFail(usuario_entity_1.Usuario, id);
        if (!req.file) {
            res.status(400).json({ message: 'No se subió ningún archivo' });
            return;
        }
        // Eliminar imagen anterior si existe
        const oldImage = usuario.img;
        // Actualizar la entidad con el nombre del archivo
        usuario.img = req.file.filename;
        await getEM().flush();
        // Eliminar la imagen anterior después de guardar la nueva
        if (oldImage) {
            (0, imageUtils_1.replaceImageFile)('usuarios', oldImage, req.file.filename);
        }
        res.status(200).json({
            message: 'Imagen subida exitosamente',
            data: {
                id: usuario.id,
                img: usuario.img,
                imageUrl: `http://localhost:3000/uploads/usuarios/${usuario.img}`,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//# sourceMappingURL=usuario.controller.js.map