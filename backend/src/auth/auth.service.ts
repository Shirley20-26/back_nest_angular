import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service.js';
import { LoginAuthDto } from './dto/login-auth.dto.js';
import { RegisterAuthDto } from './dto/register-auth.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
  ) {}

  // Registra un usuario real en la BDD (el password se encripta en UsersService)
  register(userObj: RegisterAuthDto) {
    return this.usersService.create({
      name: userObj.name,
      email: userObj.email,
      password: userObj.password,
    });
  }

  // Comprueba email y password contra la BDD con bcryptjs
  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      return null;
    }
    const passwordCorrecto = await bcrypt.compare(password, user.password);
    if (!passwordCorrecto) {
      return null;
    }
    return { id: user.id, name: user.name, email: user.email };
  }

  // Si las credenciales son correctas, firma y devuelve el token
  async login(credenciales: LoginAuthDto) {
    const user = await this.validateUser(credenciales.email, credenciales.password);
    if (!user) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }
    const payload = { email: user.email, id: user.id };
    const token = this.jwtService.sign(payload);
    return {
      access_token: token,
    };
  }
}
