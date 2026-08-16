CREATE DATABASE IF NOT EXISTS inventory_transfer_db;

USE inventory_transfer_db;

CREATE TABLE IF NOT EXISTS inventory_transfers (
    transfer_id INT PRIMARY KEY AUTO_INCREMENT,
    item_name VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    source_location VARCHAR(100) NOT NULL,
    destination_location VARCHAR(100) NOT NULL,
    transfer_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL
);

INSERT INTO inventory_transfers
(item_name, quantity, source_location, destination_location, transfer_date, status)
VALUES
('Laptop', 20, 'Warehouse A', 'Warehouse B', CURDATE(), 'IN_TRANSIT'),
('Mouse', 50, 'Warehouse B', 'Warehouse C', CURDATE(), 'COMPLETED'),
('Keyboard', 10, 'Warehouse A', 'Warehouse C', CURDATE(), 'FAILED');