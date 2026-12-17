import { MigrationInterface, QueryRunner } from 'typeorm';

// Migración 1: crea la tabla "user" solo con el id
export class TableUser1715272575482 implements MigrationInterface {
  name = 'TableUser1715272575482';

  // up: ejecuta (crea / asigna)
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "user" ("id" SERIAL NOT NULL, CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`,
    );
  }

  // down: revierte (elimina / quita)
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "user"`);
  }
}
