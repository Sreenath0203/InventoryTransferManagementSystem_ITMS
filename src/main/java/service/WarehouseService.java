package service;

import exception.InvalidDataException;
import exception.RecordNotFoundException;
import model.Warehouse;

import java.util.List;

public interface WarehouseService {
    List<Warehouse> getAllWarehouses();
    Warehouse getWarehouseById(int warehouseId) throws RecordNotFoundException;
    boolean createWarehouse(Warehouse warehouse) throws InvalidDataException;
    boolean updateWarehouse(Warehouse warehouse) throws InvalidDataException, RecordNotFoundException;
}
