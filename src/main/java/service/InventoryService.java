package service;

import model.InventoryItem;

import java.util.List;

public interface InventoryService {
    List<InventoryItem> getAllItems();
    InventoryItem getItemById(int itemId);
    List<InventoryItem> getItemsByWarehouse(int warehouseId);
    int getTotalItems();
    int getLowStockCount();
    int getOutOfStockCount();
}
