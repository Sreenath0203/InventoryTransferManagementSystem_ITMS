package dto;

public class DashboardStats {

    private int totalTransfers;
    private int requestedTransfers;
    private int pendingTransfers;
    private int approvedTransfers;
    private int inTransitTransfers;
    private int receivedTransfers;
    private int completedTransfers;
    private int cancelledTransfers;
    private int rejectedTransfers;
    private int failedTransfers;
    private int totalItems;
    private int totalWarehouses;
    private int lowStockItems;
    private int outOfStockItems;

    public DashboardStats() {}

    public int getTotalTransfers() { return totalTransfers; }
    public void setTotalTransfers(int totalTransfers) { this.totalTransfers = totalTransfers; }

    public int getRequestedTransfers() { return requestedTransfers; }
    public void setRequestedTransfers(int requestedTransfers) { this.requestedTransfers = requestedTransfers; }

    public int getPendingTransfers() { return pendingTransfers; }
    public void setPendingTransfers(int pendingTransfers) { this.pendingTransfers = pendingTransfers; }

    public int getApprovedTransfers() { return approvedTransfers; }
    public void setApprovedTransfers(int approvedTransfers) { this.approvedTransfers = approvedTransfers; }

    public int getInTransitTransfers() { return inTransitTransfers; }
    public void setInTransitTransfers(int inTransitTransfers) { this.inTransitTransfers = inTransitTransfers; }

    public int getReceivedTransfers() { return receivedTransfers; }
    public void setReceivedTransfers(int receivedTransfers) { this.receivedTransfers = receivedTransfers; }

    public int getCompletedTransfers() { return completedTransfers; }
    public void setCompletedTransfers(int completedTransfers) { this.completedTransfers = completedTransfers; }

    public int getCancelledTransfers() { return cancelledTransfers; }
    public void setCancelledTransfers(int cancelledTransfers) { this.cancelledTransfers = cancelledTransfers; }

    public int getRejectedTransfers() { return rejectedTransfers; }
    public void setRejectedTransfers(int rejectedTransfers) { this.rejectedTransfers = rejectedTransfers; }

    public int getFailedTransfers() { return failedTransfers; }
    public void setFailedTransfers(int failedTransfers) { this.failedTransfers = failedTransfers; }

    public int getTotalItems() { return totalItems; }
    public void setTotalItems(int totalItems) { this.totalItems = totalItems; }

    public int getTotalWarehouses() { return totalWarehouses; }
    public void setTotalWarehouses(int totalWarehouses) { this.totalWarehouses = totalWarehouses; }

    public int getLowStockItems() { return lowStockItems; }
    public void setLowStockItems(int lowStockItems) { this.lowStockItems = lowStockItems; }

    public int getOutOfStockItems() { return outOfStockItems; }
    public void setOutOfStockItems(int outOfStockItems) { this.outOfStockItems = outOfStockItems; }
}
