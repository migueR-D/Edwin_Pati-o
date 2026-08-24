-- ==============================================================================
-- PCMATCH - Script de Base de Datos MySQL / MariaDB (CRUD Componentes)
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS pcmatch CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pcmatch;

-- Tabla de Componentes (5 campos requeridos + id)
CREATE TABLE IF NOT EXISTS componentes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    marca VARCHAR(80) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Registros de prueba iniciales
INSERT INTO componentes (nombre, categoria, marca, precio, stock) VALUES
('AMD Ryzen 7 7800X3D', 'Procesador', 'AMD', 419.99, 15),
('NVIDIA GeForce RTX 4070 Super', 'Tarjeta Gráfica', 'NVIDIA', 599.00, 8),
('Corsair Vengeance DDR5 32GB (2x16GB)', 'Memoria RAM', 'Corsair', 129.99, 25),
('ASUS ROG Strix B650E-F Gaming WiFi', 'Placa Base', 'ASUS', 269.00, 12),
('Samsung 990 PRO 2TB NVMe M.2', 'Almacenamiento', 'Samsung', 179.99, 30),
('Corsair RM850e 850W 80+ Gold', 'Fuente de Poder', 'Corsair', 119.99, 18);
