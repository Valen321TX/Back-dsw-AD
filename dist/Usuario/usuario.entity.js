"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
const core_1 = require("@mikro-orm/core");
const baseEntity_1 = require("../shared/db/baseEntity");
const solicitud_entity_1 = require("../Solicitud/solicitud.entity");
let Usuario = class Usuario extends baseEntity_1.BaseEntity {
    constructor() {
        super(...arguments);
        this.solicitud = new core_1.Collection(this);
    }
};
exports.Usuario = Usuario;
__decorate([
    (0, core_1.Property)({ length: 255, unique: true, nullable: false }),
    __metadata("design:type", String)
], Usuario.prototype, "nombre", void 0);
__decorate([
    (0, core_1.Property)({ length: 255, unique: true, nullable: false }),
    __metadata("design:type", String)
], Usuario.prototype, "apellido", void 0);
__decorate([
    (0, core_1.Property)({ length: 255, unique: true, nullable: false }),
    __metadata("design:type", String)
], Usuario.prototype, "email", void 0);
__decorate([
    (0, core_1.Property)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], Usuario.prototype, "password", void 0);
__decorate([
    (0, core_1.Property)({ length: 20, unique: true, nullable: false }),
    __metadata("design:type", String)
], Usuario.prototype, "telefono", void 0);
__decorate([
    (0, core_1.Property)({
        length: 50,
        unique: true,
        fieldName: 'nombre_usuario',
        nullable: false,
    }),
    __metadata("design:type", String)
], Usuario.prototype, "nombreUsuario", void 0);
__decorate([
    (0, core_1.Property)({ default: 'usuario' }),
    __metadata("design:type", String)
], Usuario.prototype, "rol", void 0);
__decorate([
    (0, core_1.Property)({ length: 255, nullable: true }),
    __metadata("design:type", String)
], Usuario.prototype, "img", void 0);
__decorate([
    (0, core_1.OneToMany)(() => solicitud_entity_1.Solicitud, (solicitud) => solicitud.usuario, {
        cascade: [core_1.Cascade.ALL],
    }),
    __metadata("design:type", Object)
], Usuario.prototype, "solicitud", void 0);
exports.Usuario = Usuario = __decorate([
    (0, core_1.Entity)()
], Usuario);
//# sourceMappingURL=usuario.entity.js.map