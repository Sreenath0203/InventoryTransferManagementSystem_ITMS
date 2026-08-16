package service;

import dao.WarehouseDAO;
import dao.WarehouseDAOImpl;
import exception.InvalidDataException;
import exception.RecordNotFoundException;
import model.Warehouse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WarehouseServiceImpl implements WarehouseService {

    private final WarehouseDAO warehouseDAO;

    public WarehouseServiceImpl() {
        this.warehouseDAO = new WarehouseDAOImpl();
    }

    @Override
    public List<Warehouse> getAllWarehouses() {
        return warehouseDAO.getAllWarehouses();
    }

    @Override
    public Warehouse getWarehouseById(int warehouseId) throws RecordNotFoundException {
        Warehouse warehouse = warehouseDAO.getWarehouseById(warehouseId);
        if (warehouse == null)
            throw new RecordNotFoundException("Warehouse with ID " + warehouseId + " not found.");
        return warehouse;
    }

    @Override
    public boolean createWarehouse(Warehouse warehouse) throws InvalidDataException {
        if (warehouse.getName() == null || warehouse.getName().isBlank())
            throw new InvalidDataException("Warehouse name is required.");
        if (warehouse.getLocation() == null || warehouse.getLocation().isBlank())
            throw new InvalidDataException("Warehouse location is required.");
        return warehouseDAO.createWarehouse(warehouse);
    }

    @Override
    public boolean updateWarehouse(Warehouse warehouse) throws InvalidDataException, RecordNotFoundException {
        Warehouse existing = warehouseDAO.getWarehouseById(warehouse.getWarehouseId());
        if (existing == null)
            throw new RecordNotFoundException("Warehouse not found.");
        if (warehouse.getName() == null || warehouse.getName().isBlank())
            throw new InvalidDataException("Warehouse name is required.");
        return warehouseDAO.updateWarehouse(warehouse);
    }
}
