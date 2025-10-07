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
exports.Gastro = void 0;
const core_1 = require("@mikro-orm/core");
const baseEntity_1 = require("../shared/db/baseEntity");
const solicitud_entity_1 = require("../Solicitud/solicitud.entity");
const zona_entity_1 = require("../Zona/zona.entity");
let Gastro = class Gastro extends baseEntity_1.BaseEntity {
    constructor() {
        super(...arguments);
        this.solicitud = new core_1.Collection(this);
    }
};
exports.Gastro = Gastro;
__decorate([
    (0, core_1.Property)({ nullable: false, unique: true }),
    __metadata("design:type", String)
], Gastro.prototype, "nombreG", void 0);
__decorate([
    (0, core_1.Property)({ nullable: false }),
    __metadata("design:type", String)
], Gastro.prototype, "tipoComida", void 0);
__decorate([
    (0, core_1.Property)({ nullable: false }),
    __metadata("design:type", Number)
], Gastro.prototype, "montoG", void 0);
__decorate([
    (0, core_1.Property)({ nullable: true, unique: true }),
    __metadata("design:type", String)
], Gastro.prototype, "foto", void 0);
__decorate([
    (0, core_1.OneToMany)(() => solicitud_entity_1.Solicitud, (solicitud) => solicitud.gastronomico, {
        cascade: [core_1.Cascade.ALL],
    }),
    __metadata("design:type", Object)
], Gastro.prototype, "solicitud", void 0);
__decorate([
    (0, core_1.ManyToOne)(() => zona_entity_1.Zona, { nullable: false }),
    __metadata("design:type", Object)
], Gastro.prototype, "zona", void 0);
exports.Gastro = Gastro = __decorate([
    (0, core_1.Entity)()
], Gastro);
//# sourceMappingURL=gastronomico.entity.js.map