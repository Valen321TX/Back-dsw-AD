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
exports.Solicitud = void 0;
const core_1 = require("@mikro-orm/core");
const baseEntity_1 = require("../shared/db/baseEntity");
const usuario_entity_1 = require("../Usuario/usuario.entity");
const dj_entity_1 = require("../Dj/dj.entity");
const salon_entity_1 = require("../Salon/salon.entity");
const barra_entity_1 = require("../Barra/barra.entity");
const gastronomico_entity_1 = require("../Gastronomico/gastronomico.entity");
let Solicitud = class Solicitud extends baseEntity_1.BaseEntity {
    constructor() {
        super(...arguments);
        this.fechaSolicitud = new Date();
    }
};
exports.Solicitud = Solicitud;
__decorate([
    (0, core_1.ManyToOne)(() => usuario_entity_1.Usuario, { nullable: false }),
    __metadata("design:type", Object)
], Solicitud.prototype, "usuario", void 0);
__decorate([
    (0, core_1.ManyToOne)(() => dj_entity_1.Dj, { nullable: true }),
    __metadata("design:type", Object)
], Solicitud.prototype, "dj", void 0);
__decorate([
    (0, core_1.ManyToOne)(() => salon_entity_1.Salon, { nullable: true }),
    __metadata("design:type", Object)
], Solicitud.prototype, "salon", void 0);
__decorate([
    (0, core_1.ManyToOne)(() => barra_entity_1.Barra, { nullable: true }),
    __metadata("design:type", Object)
], Solicitud.prototype, "barra", void 0);
__decorate([
    (0, core_1.ManyToOne)(() => gastronomico_entity_1.Gastro, { nullable: true }),
    __metadata("design:type", Object)
], Solicitud.prototype, "gastronomico", void 0);
__decorate([
    (0, core_1.Property)({ nullable: false }),
    __metadata("design:type", String)
], Solicitud.prototype, "estado", void 0);
__decorate([
    (0, core_1.Property)({ type: core_1.DateTimeType }),
    __metadata("design:type", Object)
], Solicitud.prototype, "fechaSolicitud", void 0);
__decorate([
    (0, core_1.Property)({ type: core_1.DateTimeType, nullable: false }),
    __metadata("design:type", Date)
], Solicitud.prototype, "fechaEvento", void 0);
__decorate([
    (0, core_1.Property)({ nullable: true }),
    __metadata("design:type", Number)
], Solicitud.prototype, "montoDj", void 0);
__decorate([
    (0, core_1.Property)({ nullable: true }),
    __metadata("design:type", Number)
], Solicitud.prototype, "montoSalon", void 0);
__decorate([
    (0, core_1.Property)({ nullable: true }),
    __metadata("design:type", Number)
], Solicitud.prototype, "montoBarra", void 0);
__decorate([
    (0, core_1.Property)({ nullable: true }),
    __metadata("design:type", Number)
], Solicitud.prototype, "montoGastro", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Solicitud.prototype, "montoTotal", void 0);
exports.Solicitud = Solicitud = __decorate([
    (0, core_1.Entity)()
], Solicitud);
//# sourceMappingURL=solicitud.entity.js.map