export async function up(db) {
  await db.query(`ALTER TABLE livros ADD COLUMN capa_url VARCHAR(255);`);
}

export async function down(db) {
  await db.query(`ALTER TABLE livros DROP COLUMN capa_url;`);
}
