import { AuthGuard } from '@nestjs/passport';

// Guard que protege las rutas: exige un token JWT válido
export class JwtAuthGuard extends AuthGuard('jwt') {}
