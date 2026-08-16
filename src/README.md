# Inventory Transfer Management System

## Project Description

A Java-based Inventory Transfer Management System that manages the movement of inventory between different warehouse locations.

The system uses a layered backend architecture with Java, JDBC, and MySQL.

## Technologies Used

- Java
- JDBC
- MySQL
- MySQL Connector/J
- VS Code

## Project Structure

src/
├── constants/
├── dao/
├── db/
├── exception/
├── model/
├── service/
├── util/
└── Main.java

database/
└── inventory_transfer.sql

## Features

1. Create inventory transfer
2. View all transfers
3. View transfer by ID
4. Update transfer status
5. Delete failed transfers
6. Input validation
7. Custom exception handling
8. MySQL database integration

## Transfer Status

- PENDING
- IN_TRANSIT
- COMPLETED
- FAILED

## Database Setup

1. Open MySQL.
2. Run:

database/inventory_transfer.sql

3. Make sure the database is created:

inventory_transfer_db

4. Verify the table:

inventory_transfers

## MySQL Configuration

Update the database configuration in:

src/db/DBProperties.java

with your own MySQL username and password.

## Compile

From the project root:

```powershell
javac -cp "C:\javaserver\mysql-connector-j-9.4.0.jar" -d out src\model\InventoryTransfer.java src\db\DBConnection.java src\db\DBProperties.java src\dao\TransferDAO.java src\dao\TransferDAOImpl.java src\service\TransferService.java src\service\TransferServiceImpl.java src\constants\AppConstants.java src\exception\InvalidDataException.java src\exception\RecordNotFoundException.java src\util\InputUtil.java src\util\ValidationUtil.java src\util\MenuUtil.java src\Main.java