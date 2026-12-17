import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'dotenv';

@Injectable()
export class ConfigService {
  // Aquí se cargan todas las variables del archivo .env elegido
  private readonly envConfig: { [key: string]: string };

  constructor() {
    // Si NODE_ENV no existe, se asume desarrollo
    const env = process.env.NODE_ENV || 'development';

    // El proyecto es ESM (no existe __dirname), por eso se parte desde la raíz del proyecto
    const envFilePath = path.resolve(process.cwd(), `.env.${env}`);

    const existsPath = fs.existsSync(envFilePath);
    if (!existsPath) {
      console.log(`.env.${env} no existe`);
      process.exit(0);
    }

    this.envConfig = parse(fs.readFileSync(envFilePath));
  }

  // Devuelve el valor de una variable de entorno por su llave
  get(key: string): string {
    return this.envConfig[key];
  }
}
