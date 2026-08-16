package model;

public class InventoryItem {

    private int itemId;
    private String sku;
    private String itemName;
    private String category;
    private double unitPrice;
    private int reorderLevel;
    private String createdAt;
    private String updatedAt;

    // Transient: aggregated stock (sum across warehouses or per warehouse)
    private int totalQuantity;
    private String stockStatus; // IN_STOCK, LOW_STOCK, CRITICAL, OUT_OF_STOCK

    // Transient: per-warehouse quantity (used in stock detail)
    private Integer warehouseQuantity;
    private Integer warehouseId;
    private String warehouseName;

    public InventoryItem() {}

    public InventoryItem(int itemId, String sku, String itemName, String category,
                         double unitPrice, int reorderLevel) {
        this.itemId = itemId;
        this.sku = sku;
        this.itemName = itemName;
        this.category = category;
        this.unitPrice = unitPrice;
        this.reorderLevel = reorderLevel;
    }

    public int getItemId() { return itemId; }
    public void setItemId(int itemId) { this.itemId = itemId; }

    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }

    public String getItemName() { return itemName; }
    public void setItemName(String itemName) { this.itemName = itemName; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public double getUnitPrice() { return unitPrice; }
    public void setUnitPrice(double unitPrice) { this.unitPrice = unitPrice; }

    public int getReorderLevel() { return reorderLevel; }
    public void setReorderLevel(int reorderLevel) { this.reorderLevel = reorderLevel; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

    public String getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(String updatedAt) { this.updatedAt = updatedAt; }

    public int getTotalQuantity() { return totalQuantity; }
    public void setTotalQuantity(int totalQuantity) { this.totalQuantity = totalQuantity; }

    public String getStockStatus() { return stockStatus; }
    public void setStockStatus(String stockStatus) { this.stockStatus = stockStatus; }

    public Integer getWarehouseQuantity() { return warehouseQuantity; }
    public void setWarehouseQuantity(Integer warehouseQuantity) { this.warehouseQuantity = warehouseQuantity; }

    public Integer getWarehouseId() { return warehouseId; }
    public void setWarehouseId(Integer warehouseId) { this.warehouseId = warehouseId; }

    public String getWarehouseName() { return warehouseName; }
    public void setWarehouseName(String warehouseName) { this.warehouseName = warehouseName; }
}
