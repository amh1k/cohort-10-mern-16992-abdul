-- Runs once on first container start (empty volume).
CREATE DATABASE IF NOT EXISTS notes_app_test;
-- Global grant so Prisma Migrate can create its shadow database.
GRANT ALL PRIVILEGES ON *.* TO 'notes'@'%';
FLUSH PRIVILEGES;
