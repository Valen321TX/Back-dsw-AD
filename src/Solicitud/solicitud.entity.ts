import {
  Entity,
  ManyToOne,
  Property,
  Rel,
  DateTimeType,
} from '@mikro-orm/core';
import { BaseEntity } from '../shared/db/baseEntity';
import { Usuario } from '../Usuario/usuario.entity';
import { Dj } from '../Dj/dj.entity';
import { Salon } from '../Salon/salon.entity';
import { Barra } from '../Barra/barra.entity';
import { Gastro } from '../Gastronomico/gastronomico.entity';

@Entity()
export class Solicitud extends BaseEntity {
  @ManyToOne(() => Usuario, { nullable: false })
  usuario!: Rel<Usuario>;

  @ManyToOne(() => Dj, { nullable: true })
  dj?: Rel<Dj>;

  @ManyToOne(() => Salon, { nullable: true })
  salon?: Rel<Salon>;

  @ManyToOne(() => Barra, { nullable: true })
  barra?: Rel<Barra>;

  @ManyToOne(() => Gastro, { nullable: true })
  gastronomico?: Rel<Gastro>;

  @Property({ nullable: false })
  estado!: string;

  @Property({ type: DateTimeType })
  fechaSolicitud = new Date();

  @Property({ type: DateTimeType, nullable: false })
  fechaEvento!: Date;

  @Property({ nullable: true })
  montoDj?: number;

  @Property({ nullable: true })
  montoSalon?: number;

  @Property({ nullable: true })
  montoBarra?: number;

  @Property({ nullable: true })
  montoGastro?: number;

  @Property()
  montoTotal!: number;
}
