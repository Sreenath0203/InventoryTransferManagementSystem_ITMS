package dao;

import model.Warehouse;

import java.util.List;

public interface WarehouseDAO {
    List<Warehouse> getAllWarehouses();
    Warehouse getWarehouseById(int warehouseId);
    boolean createWarehouse(Warehouse warehouse);
    boolean updateWarehouse(Warehouse warehouse);
}
