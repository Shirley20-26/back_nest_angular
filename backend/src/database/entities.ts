import { User } from '../users/entities/user.entity.js';
import { Categoria } from '../categoria/entities/categoria.entity.js';
import { Persona } from '../persona/entities/persona.entity.js';

// Lista de entidades que se cargan en la conexión (en ESM no existe __dirname para usar el patrón *.entity)
export const entidades = [User, Categoria, Persona];
