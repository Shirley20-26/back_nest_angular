import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '../../config/config.service.js';
import { jwtConstants } from '../constants.js';

// Lee el secreto desde las variables de entorno (el mismo que usa auth.module.ts)
function obtenerSecreto(config: ConfigService): string {
  const secreto = config.get(jwtConstants.secretKey);
  if (!secreto) {
    throw new Error(`${jwtConstants.secretKey} no está definido en el archivo .env`);
  }
  return secreto;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      // Captura el token que envía el cliente: Authorization: Bearer <token>
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: obtenerSecreto(config),
    });
  }

  // Valida los datos que llegan a partir del token; lo que retorna queda en req.user
  async validate(payload: any) {
    return { email: payload.email, id: payload.id };
  }
}
