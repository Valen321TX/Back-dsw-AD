"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaceImageFile = exports.deleteImageFile = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
/**
 * Elimina un archivo de imagen del sistema de archivos
 * @param folder - Carpeta donde está la imagen (usuarios, djs, barras, etc.)
 * @param filename - Nombre del archivo a eliminar
 * @returns boolean - true si se eliminó correctamente, false si no existía
 */
const deleteImageFile = (folder, filename) => {
    if (!filename)
        return false;
    try {
        const filePath = path_1.default.join(process.cwd(), 'public', 'uploads', folder, filename);
        if (fs_1.default.existsSync(filePath)) {
            fs_1.default.unlinkSync(filePath);
            console.log(`✅ Imagen eliminada: ${filePath}`);
            return true;
        }
        else {
            console.log(`⚠️ Imagen no encontrada: ${filePath}`);
            return false;
        }
    }
    catch (error) {
        console.error(`❌ Error eliminando imagen ${folder}/${filename}:`, error);
        return false;
    }
};
exports.deleteImageFile = deleteImageFile;
/**
 * Elimina la imagen anterior cuando se actualiza con una nueva
 * @param folder - Carpeta de imágenes
 * @param oldFilename - Nombre del archivo anterior
 * @param newFilename - Nombre del archivo nuevo
 */
const replaceImageFile = (folder, oldFilename, newFilename) => {
    if (oldFilename && oldFilename !== newFilename) {
        (0, exports.deleteImageFile)(folder, oldFilename);
    }
};
exports.replaceImageFile = replaceImageFile;
//# sourceMappingURL=imageUtils.js.map