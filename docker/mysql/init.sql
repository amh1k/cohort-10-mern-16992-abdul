CREATE DATABASE IF NOT EXISTS notes_app_test;
CREATE DATABASE IF NOT EXISTS notes_app_shadow;
GRANT ALL PRIVILEGES ON notes_app_shadow.* TO 'notes'@'%';
CREATE USER IF NOT EXISTS 'notes_test'@'%' IDENTIFIED BY 'notes_test';
GRANT ALL PRIVILEGES ON notes_app_test.* TO 'notes_test'@'%';
FLUSH PRIVILEGES;
