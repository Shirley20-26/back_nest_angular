// Constantes del JWT. El secreto NO se escribe aquí: se lee de SECRET_JWT en el .env
export const jwtConstants = {
  secretKey: 'SECRET_JWT', // nombre de la variable de entorno
  expiresIn: '60s', // el token vale solo 60 segundos
} as const;
