import { MigrationInterface, QueryRunner } from 'typeorm';

// Migración 2: agrega los campos name, email y password a la tabla "user"
export class ModificandoTableUser1715273100000 implements MigrationInterface {
  name = 'ModificandoTableUser1715273100000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" ADD "name" character varying NOT NULL`);
    await queryRunner.query(`ALTER TABLE "user" ADD "email" character varying NOT NULL`);
    await queryRunner.query(`ALTER TABLE "user" ADD "password" character varying NOT NULL`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "password"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "email"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "name"`);
  }
}
