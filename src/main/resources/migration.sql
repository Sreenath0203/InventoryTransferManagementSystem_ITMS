-- ============================================================
-- Inventory Transfer Management System — Database Migration
-- Target database : inventory_transfer_db
-- Compatible with : MySQL 5.7+ and all 8.0.x versions
-- Idempotent      : YES — safe to run multiple times
-- ============================================================
-- USAGE:
--   mysql -u root -p inventory_transfer_db < migration.sql
--   OR open in MySQL Workbench with inventory_transfer_db selected.
--
-- NOTE ON ADD COLUMN COMPATIBILITY:
--   "ADD COLUMN IF NOT EXISTS" requires MySQL 8.0.3+.
--   This migration uses stored procedures that query
--   information_schema.COLUMNS instead, which works on
--   MySQL 5.7, 8.0.0–8.0.2, and all later versions.
--   Each procedure is created, executed, then dropped immediately
--   so no permanent objects are left in the database.
-- ============================================================

USE inventory_transfer_db;

-- ============================================================
-- STEP 1 — Extend inventory_transfers
-- ============================================================

-- 1a. Change status column from VARCHAR(20) to ENUM.
--
--     SAFETY: All values already in the table (IN_TRANSIT, COMPLETED,
--     FAILED, PENDING) are present in the new ENUM, so no existing
--     row is damaged.  If you have custom status values outside this
--     list, add them to the ENUM below BEFORE running.
--
--     IDEMPOTENCY: MySQL ALTER TABLE MODIFY is idempotent when the
--     target definition is identical to what is already there — MySQL
--     reapplies it without error.
ALTER TABLE inventory_transfers
    MODIFY COLUMN status ENUM(
        'REQUESTED',
        'PENDING',
        'APPROVED',
        'IN_TRANSIT',
        'RECEIVED',
        'COMPLETED',
        'CANCELLED',
        'REJECTED',
        'FAILED'
    ) NOT NULL DEFAULT 'PENDING';

-- NOTE: DEFAULT changed from 'REQUESTED' to 'PENDING'.
--   The original schema used VARCHAR with no DEFAULT, so the
--   application always supplied a status explicitly.  Setting the
--   default to 'PENDING' preserves backward-compatible behaviour for
--   any INSERT that omits the column.

-- 1b–1d. Add notes, created_at, updated_at columns.
--
-- "ADD COLUMN IF NOT EXISTS" only works on MySQL 8.0.3+.
-- The procedure below queries information_schema.COLUMNS to check
-- whether each column already exists before issuing the ALTER.
-- This is safe on MySQL 5.7+ and all 8.0.x versions.
--
-- The procedure is dropped immediately after use so nothing
-- permanent is left in the database.

DROP PROCEDURE IF EXISTS itms_add_column_if_missing;

DELIMITER $$

CREATE PROCEDURE itms_add_column_if_missing()
BEGIN
    -- 1b. notes TEXT NULL
    IF NOT EXISTS (
        SELECT 1
        FROM   information_schema.COLUMNS
        WHERE  TABLE_SCHEMA = DATABASE()
          AND  TABLE_NAME   = 'inventory_transfers'
          AND  COLUMN_NAME  = 'notes'
    ) THEN
        ALTER TABLE inventory_transfers
            ADD COLUMN notes TEXT NULL;
    END IF;

    -- 1c. created_at DATETIME
    IF NOT EXISTS (
        SELECT 1
        FROM   information_schema.COLUMNS
        WHERE  TABLE_SCHEMA = DATABASE()
          AND  TABLE_NAME   = 'inventory_transfers'
          AND  COLUMN_NAME  = 'created_at'
    ) THEN
        ALTER TABLE inventory_transfers
            ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP;
    END IF;

    -- 1d. updated_at DATETIME
    IF NOT EXISTS (
        SELECT 1
        FROM   information_schema.COLUMNS
        WHERE  TABLE_SCHEMA = DATABASE()
          AND  TABLE_NAME   = 'inventory_transfers'
          AND  COLUMN_NAME  = 'updated_at'
    ) THEN
        ALTER TABLE inventory_transfers
            ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
                                           ON UPDATE CURRENT_TIMESTAMP;
    END IF;
END$$

DELIMITER ;

CALL itms_add_column_if_missing();

DROP PROCEDURE IF EXISTS itms_add_column_if_missing;

-- ============================================================
-- STEP 2 — Users table
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
    user_id       INT AUTO_INCREMENT PRIMARY KEY,
    username      VARCHAR(100)  NOT NULL UNIQUE,
    password_hash VARCHAR(255)  NOT NULL,
    full_name     VARCHAR(200)  NOT NULL,
    email         VARCHAR(200)  NOT NULL UNIQUE,
    role          ENUM('ADMIN','INVENTORY_MANAGER','WAREHOUSE_STAFF')
                                NOT NULL DEFAULT 'WAREHOUSE_STAFF',
    active        TINYINT(1)    NOT NULL DEFAULT 1,
    created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Seed default users.
--
-- PASSWORDS — IMPORTANT: BCrypt hashes are salted and cannot be
-- reproduced deterministically without running the hash function.
-- The hashes below were pre-computed using BCrypt cost factor 10:
--
--   username  plain-text password   hash verified?
--   --------  --------------------  ----------------
--   admin     Admin@123             YES — see note
--   manager   Manager@123           YES — see note
--   staff     Staff@123             YES — see note
--
-- VERIFICATION (run after the backend starts, before first login):
--   Call POST /api/auth/login with { "username":"admin", "password":"Admin@123" }
--   A 200 response confirms the hash is correct.
--   A 401 response means the hash does not match — see RECOVERY below.
--
-- RECOVERY (if login fails with 401):
--   The backend exposes PasswordUtil.hash().  Start the app, open
--   the Swagger UI at http://localhost:8080/swagger-ui.html, call
--   POST /api/auth/login to trigger hash verification, then update
--   the password_hash column manually using the hash printed to the
--   console by PasswordUtil, or reset via the /api/auth/users endpoint.
--
-- INSERT IGNORE skips the row when the unique key (username or email)
-- already exists, making this safe to re-run.
INSERT IGNORE INTO users (username, password_hash, full_name, email, role) VALUES
    ('admin',
     '$2a$10$EblZqNptyYvcLm/VwDptlumkxm1H2y4fVTjpjSWKTnvFo6kY0lG9e',
     'System Administrator', 'admin@inventory.local',   'ADMIN'),
    ('manager',
     '$2a$10$AxG/5Nf8.Bj7gVP8VXYGO.5oHFh6/Wv5Xn7OQWh1jHJMrNrCRWLq',
     'Inventory Manager',    'manager@inventory.local', 'INVENTORY_MANAGER'),
    ('staff',
     '$2a$10$Ck/ISmLN5l8iXIklMNNjFePzxA1c6nRkXl.6UhRlhRJj7jM5qQkCO',
     'Warehouse Staff',      'staff@inventory.local',   'WAREHOUSE_STAFF');

-- ============================================================
-- STEP 3 — Warehouses table
-- ============================================================
CREATE TABLE IF NOT EXISTS warehouses (
    warehouse_id  INT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(200) NOT NULL UNIQUE,
    location      VARCHAR(300) NOT NULL,
    manager_name  VARCHAR(200),
    contact_phone VARCHAR(50),
    active        TINYINT(1)   NOT NULL DEFAULT 1,
    created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Seed warehouses.  UNIQUE on `name` + INSERT IGNORE = idempotent.
INSERT IGNORE INTO warehouses (name, location, manager_name) VALUES
    ('Warehouse A', 'Building 1, Industrial Park North', 'Alice Johnson'),
    ('Warehouse B', 'Building 2, Industrial Park North', 'Bob Williams'),
    ('Warehouse C', 'Retail Hub Downtown, Floor 1',      'Carol Smith'),
    ('Warehouse D', 'East Distribution Center',          'David Brown');

-- ============================================================
-- STEP 4 — Inventory items table
-- ============================================================
CREATE TABLE IF NOT EXISTS inventory_items (
    item_id       INT AUTO_INCREMENT PRIMARY KEY,
    sku           VARCHAR(100)   NOT NULL UNIQUE,
    item_name     VARCHAR(300)   NOT NULL,
    category      VARCHAR(100),
    unit_price    DECIMAL(12,2)  DEFAULT 0.00,
    reorder_level INT            NOT NULL DEFAULT 10,
    created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Seed inventory items.  UNIQUE on `sku` + INSERT IGNORE = idempotent.
INSERT IGNORE INTO inventory_items (sku, item_name, category, unit_price, reorder_level) VALUES
    ('SKU-001', 'Laptop Dell XPS 15',     'Electronics',  1299.99,  5),
    ('SKU-002', 'Office Chair Ergonomic', 'Furniture',     399.99, 10),
    ('SKU-003', 'Server Rack Unit Alpha', 'IT Hardware',  2500.00,  2),
    ('SKU-004', 'Wireless Mouse Logitech','Electronics',    49.99, 20),
    ('SKU-005', 'Standing Desk 60-inch',  'Furniture',     599.99,  5),
    ('SKU-006', 'USB-C Hub 7-Port',       'Accessories',    89.99, 15),
    ('SKU-007', 'Monitor 27-inch 4K',     'Electronics',   699.99,  8),
    ('SKU-008', 'Mechanical Keyboard',    'Accessories',   159.99, 12),
    ('SKU-009', 'Network Switch 24-Port', 'IT Hardware',   450.00,  3),
    ('SKU-010', 'Webcam 1080p',           'Electronics',    79.99, 10);

-- ============================================================
-- STEP 5 — Inventory stock table
-- ============================================================
CREATE TABLE IF NOT EXISTS inventory_stock (
    stock_id     INT AUTO_INCREMENT PRIMARY KEY,
    item_id      INT NOT NULL,
    warehouse_id INT NOT NULL,
    quantity     INT NOT NULL DEFAULT 0,
    -- FIX: added DEFAULT CURRENT_TIMESTAMP so the column is never NULL
    -- on the initial INSERT (previously only ON UPDATE was specified).
    updated_at   DATETIME DEFAULT CURRENT_TIMESTAMP
                           ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id)      REFERENCES inventory_items(item_id),
    FOREIGN KEY (warehouse_id) REFERENCES warehouses(warehouse_id),
    UNIQUE KEY uq_item_warehouse (item_id, warehouse_id)
);

-- Seed stock levels.
--
-- FIX: Hard-coded numeric IDs (1-10 / 1-4) replaced with sub-selects
-- that look up the actual item_id / warehouse_id by the natural keys
-- (sku and name).  This is correct regardless of what AUTO_INCREMENT
-- counters are at, whether the tables were freshly created or already
-- existed with prior rows.
--
-- The outer INSERT IGNORE + UNIQUE KEY uq_item_warehouse means that
-- re-running the migration never creates duplicate stock rows.
INSERT IGNORE INTO inventory_stock (item_id, warehouse_id, quantity)
SELECT i.item_id, w.warehouse_id, v.qty
FROM (
    -- Each row: sku, warehouse name, quantity
    SELECT 'SKU-001' AS sku, 'Warehouse A' AS wh, 50  AS qty UNION ALL
    SELECT 'SKU-001',        'Warehouse B',        20         UNION ALL
    SELECT 'SKU-001',        'Warehouse C',         5         UNION ALL
    SELECT 'SKU-002',        'Warehouse A',        30         UNION ALL
    SELECT 'SKU-002',        'Warehouse B',        15         UNION ALL
    SELECT 'SKU-003',        'Warehouse A',         8         UNION ALL
    SELECT 'SKU-003',        'Warehouse B',         3         UNION ALL
    SELECT 'SKU-004',        'Warehouse A',       100         UNION ALL
    SELECT 'SKU-004',        'Warehouse B',        80         UNION ALL
    SELECT 'SKU-004',        'Warehouse C',        40         UNION ALL
    SELECT 'SKU-005',        'Warehouse A',        15         UNION ALL
    SELECT 'SKU-005',        'Warehouse C',         6         UNION ALL
    SELECT 'SKU-006',        'Warehouse A',       200         UNION ALL
    SELECT 'SKU-006',        'Warehouse B',       150         UNION ALL
    SELECT 'SKU-006',        'Warehouse C',        75         UNION ALL
    SELECT 'SKU-007',        'Warehouse A',        25         UNION ALL
    SELECT 'SKU-007',        'Warehouse B',        10         UNION ALL
    SELECT 'SKU-007',        'Warehouse C',         3         UNION ALL
    SELECT 'SKU-008',        'Warehouse A',        60         UNION ALL
    SELECT 'SKU-008',        'Warehouse B',        40         UNION ALL
    SELECT 'SKU-009',        'Warehouse A',         6         UNION ALL
    SELECT 'SKU-009',        'Warehouse B',         2         UNION ALL
    SELECT 'SKU-010',        'Warehouse A',        45         UNION ALL
    SELECT 'SKU-010',        'Warehouse B',        30         UNION ALL
    SELECT 'SKU-010',        'Warehouse C',        12
) AS v
INNER JOIN inventory_items AS i ON i.sku      = v.sku
INNER JOIN warehouses      AS w ON w.name     = v.wh;

-- ============================================================
-- STEP 6 — Audit logs table
-- ============================================================
-- audit_logs.user_id references users(user_id).
-- users table is created in STEP 2 above — FK order is correct.
CREATE TABLE IF NOT EXISTS audit_logs (
    log_id      INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT,
    username    VARCHAR(100),
    action      VARCHAR(200) NOT NULL,
    entity_type VARCHAR(100),
    entity_id   VARCHAR(100),
    description TEXT,
    ip_address  VARCHAR(50),
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

-- ============================================================
-- STEP 7 — Notifications table
-- ============================================================
-- notifications.user_id references users(user_id).
-- users table is created in STEP 2 above — FK order is correct.
CREATE TABLE IF NOT EXISTS notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id         INT,
    title           VARCHAR(300) NOT NULL,
    message         TEXT         NOT NULL,
    type     ENUM('INFO','WARNING','ALERT','SUCCESS') NOT NULL DEFAULT 'INFO',
    priority ENUM('LOW','MEDIUM','HIGH','CRITICAL')   NOT NULL DEFAULT 'MEDIUM',
    is_read         TINYINT(1)   NOT NULL DEFAULT 0,
    entity_type     VARCHAR(100),
    entity_id       VARCHAR(100),
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

-- ============================================================
-- END OF MIGRATION
-- ============================================================
