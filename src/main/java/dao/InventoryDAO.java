package dao;

import model.InventoryItem;

import java.util.List;

public interface InventoryDAO {
    List<InventoryItem> getAllItems();
    List<InventoryItem> getItemsWithStock();
    InventoryItem getItemById(int itemId);
    List<InventoryItem> getItemsByWarehouse(int warehouseId);
    int getTotalItems();
    int getLowStockCount();
    int getOutOfStockCount();
}
