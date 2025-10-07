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
exports.Zona = void 0;
const core_1 = require("@mikro-orm/core");
const baseEntity_1 = require("../shared/db/baseEntity");
const dj_entity_1 = require("../Dj/dj.entity");
const salon_entity_1 = require("../Salon/salon.entity");
const barra_entity_1 = require("../Barra/barra.entity");
const gastronomico_entity_1 = require("../Gastronomico/gastronomico.entity");
let Zona = class Zona extends baseEntity_1.BaseEntity {
    constructor() {
        super(...arguments);
        this.gastro = new core_1.Collection(this);
        this.salon = new core_1.Collection(this);
        this.barra = new core_1.Collection(this);
        this.dj = new core_1.Collection(this);
    }
};
exports.Zona = Zona;
__decorate([
    (0, core_1.Property)({ nullable: false, unique: true }),
    __metadata("design:type", String)
], Zona.prototype, "nombre", void 0);
__decorate([
    (0, core_1.OneToMany)(() => gastronomico_entity_1.Gastro, (gastro) => gastro.zona, { cascade: [core_1.Cascade.ALL] }),
    __metadata("design:type", Object)
], Zona.prototype, "gastro", void 0);
__decorate([
    (0, core_1.OneToMany)(() => salon_entity_1.Salon, (salon) => salon.zona, { cascade: [core_1.Cascade.ALL] }),
    __metadata("design:type", Object)
], Zona.prototype, "salon", void 0);
__decorate([
    (0, core_1.OneToMany)(() => barra_entity_1.Barra, barra => barra.zona, { cascade: [core_1.Cascade.ALL] }),
    __metadata("design:type", Object)
], Zona.prototype, "barra", void 0);
__decorate([
    (0, core_1.OneToMany)(() => dj_entity_1.Dj, (dj) => dj.zona, { cascade: [core_1.Cascade.ALL] }),
    __metadata("design:type", Object)
], Zona.prototype, "dj", void 0);
exports.Zona = Zona = __decorate([
    (0, core_1.Entity)()
], Zona);
//# sourceMappingURL=zona.entity.js.map