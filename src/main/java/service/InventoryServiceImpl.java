package service;

import dao.InventoryDAO;
import dao.InventoryDAOImpl;
import model.InventoryItem;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryServiceImpl implements InventoryService {

    private final InventoryDAO inventoryDAO;

    public InventoryServiceImpl() {
        this.inventoryDAO = new InventoryDAOImpl();
    }

    @Override
    public List<InventoryItem> getAllItems() {
        return inventoryDAO.getAllItems();
    }

    @Override
    public InventoryItem getItemById(int itemId) {
        return inventoryDAO.getItemById(itemId);
    }

    @Override
    public List<InventoryItem> getItemsByWarehouse(int warehouseId) {
        return inventoryDAO.getItemsByWarehouse(warehouseId);
    }

    @Override
    public int getTotalItems() {
        return inventoryDAO.getTotalItems();
    }

    @Override
    public int getLowStockCount() {
        return inventoryDAO.getLowStockCount();
    }

    @Override
    public int getOutOfStockCount() {
        return inventoryDAO.getOutOfStockCount();
    }
}
