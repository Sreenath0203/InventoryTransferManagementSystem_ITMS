package model;

public class InventoryTransfer {

    private int transferId;
    private String itemName;
    private int quantity;
    private String sourceLocation;
    private String destinationLocation;
    private String transferDate;
    private String status;

    public InventoryTransfer() {
    }

    public InventoryTransfer(
            int transferId,
            String itemName,
            int quantity,
            String sourceLocation,
            String destinationLocation,
            String transferDate,
            String status) {

        this.transferId = transferId;
        this.itemName = itemName;
        this.quantity = quantity;
        this.sourceLocation = sourceLocation;
        this.destinationLocation = destinationLocation;
        this.transferDate = transferDate;
        this.status = status;
    }

    public InventoryTransfer(
            String itemName,
            int quantity,
            String sourceLocation,
            String destinationLocation,
            String transferDate,
            String status) {

        this.itemName = itemName;
        this.quantity = quantity;
        this.sourceLocation = sourceLocation;
        this.destinationLocation = destinationLocation;
        this.transferDate = transferDate;
        this.status = status;
    }

    public int getTransferId() {
        return transferId;
    }

    public void setTransferId(int transferId) {
        this.transferId = transferId;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getSourceLocation() {
        return sourceLocation;
    }

    public void setSourceLocation(String sourceLocation) {
        this.sourceLocation = sourceLocation;
    }

    public String getDestinationLocation() {
        return destinationLocation;
    }

    public void setDestinationLocation(String destinationLocation) {
        this.destinationLocation = destinationLocation;
    }

    public String getTransferDate() {
        return transferDate;
    }

    public void setTransferDate(String transferDate) {
        this.transferDate = transferDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    @Override
    public String toString() {
        return "InventoryTransfer{" +
                "transferId=" + transferId +
                ", itemName='" + itemName + '\'' +
                ", quantity=" + quantity +
                ", sourceLocation='" + sourceLocation + '\'' +
                ", destinationLocation='" + destinationLocation + '\'' +
                ", transferDate='" + transferDate + '\'' +
                ", status='" + status + '\'' +
                '}';
    }
}