CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);
INSERT INTO departments (name)
VALUES
('IT'),
('Electrical'),
('Maintenance');