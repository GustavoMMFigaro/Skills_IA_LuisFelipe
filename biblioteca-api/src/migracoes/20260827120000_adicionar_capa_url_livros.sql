-- up
ALTER TABLE livros ADD COLUMN capa_url VARCHAR(255);

-- down
ALTER TABLE livros DROP COLUMN capa_url;
