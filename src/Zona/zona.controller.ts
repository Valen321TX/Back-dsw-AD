import { Zona } from './zona.entity';
import { Request, Response, NextFunction } from 'express';
import { getORM } from '../shared/db/orm';

// Helper function para evitar la evaluación al importar
const getEM = () => getORM().em.fork();

function sanitizedZonaInput(req: Request, res: Response, next: NextFunction) {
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

async function findAll(req: Request, res: Response) {
  try {
    const Zonas = await getEM().find(
      Zona,
      {},
      { populate: ['dj', 'salon', 'barra', 'gastro'] }
    );
    res
      .status(200)
      .json({ message: 'todas las zonas encontradas', data: Zonas });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
}

async function findById(req: Request, res: Response) {
  try {
    const id = Number.parseInt(req.params.id);
    const zona = await getEM().findOneOrFail(Zona, id);
    res.status(200).json({ message: 'zona encontrada', data: zona });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
}

async function add(req: Request, res: Response) {
  try {
    const zona = getEM().create(Zona, req.body.sanitizedInput);
    await getEM().flush();
    res.status(201).json({ message: 'zona creada', data: zona });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
}

async function modify(req: Request, res: Response) {
  try {
    const id = Number.parseInt(req.params.id);
    const zona = await getEM().findOneOrFail(Zona, id);
    getEM().assign(zona, req.body.sanitizedInput);
    await getEM().flush();
    res.status(200).json({ message: 'zona modificada', data: zona });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
}

async function remove(req: Request, res: Response) {
  try {
    const id = Number.parseInt(req.params.id);
    const zona = getEM().getReference(Zona, id);
    await getEM().removeAndFlush(zona);
    res.status(200).json({ message: 'Zona borrada' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
}

export { sanitizedZonaInput, findAll, findById, add, modify, remove };
