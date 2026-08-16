package model;

public class Warehouse {

    private int warehouseId;
    private String name;
    private String location;
    private String managerName;
    private String contactPhone;
    private boolean active;
    private String createdAt;
    private String updatedAt;

    // Transient stats (not stored in DB, computed per query)
    private int totalItems;
    private int incomingTransfers;
    private int outgoingTransfers;
    private int lowStockItems;

    public Warehouse() {}

    public Warehouse(int warehouseId, String name, String location, String managerName, String contactPhone, boolean active) {
        this.warehouseId = warehouseId;
        this.name = name;
        this.location = location;
        this.managerName = managerName;
        this.contactPhone = contactPhone;
        this.active = active;
    }

    public int getWarehouseId() { return warehouseId; }
    public void setWarehouseId(int warehouseId) { this.warehouseId = warehouseId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getManagerName() { return managerName; }
    public void setManagerName(String managerName) { this.managerName = managerName; }

    public String getContactPhone() { return contactPhone; }
    public void setContactPhone(String contactPhone) { this.contactPhone = contactPhone; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

    public String getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(String updatedAt) { this.updatedAt = updatedAt; }

    public int getTotalItems() { return totalItems; }
    public void setTotalItems(int totalItems) { this.totalItems = totalItems; }

    public int getIncomingTransfers() { return incomingTransfers; }
    public void setIncomingTransfers(int incomingTransfers) { this.incomingTransfers = incomingTransfers; }

    public int getOutgoingTransfers() { return outgoingTransfers; }
    public void setOutgoingTransfers(int outgoingTransfers) { this.outgoingTransfers = outgoingTransfers; }

    public int getLowStockItems() { return lowStockItems; }
    public void setLowStockItems(int lowStockItems) { this.lowStockItems = lowStockItems; }
}
