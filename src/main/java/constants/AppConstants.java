package constants;

public class AppConstants {

    // Original statuses (preserved)
    public static final String STATUS_PENDING    = "PENDING";
    public static final String STATUS_IN_TRANSIT = "IN_TRANSIT";
    public static final String STATUS_COMPLETED  = "COMPLETED";
    public static final String STATUS_FAILED     = "FAILED";

    // New workflow statuses
    public static final String STATUS_REQUESTED  = "REQUESTED";
    public static final String STATUS_APPROVED   = "APPROVED";
    public static final String STATUS_RECEIVED   = "RECEIVED";
    public static final String STATUS_CANCELLED  = "CANCELLED";
    public static final String STATUS_REJECTED   = "REJECTED";

    // Roles
    public static final String ROLE_ADMIN             = "ADMIN";
    public static final String ROLE_INVENTORY_MANAGER = "INVENTORY_MANAGER";
    public static final String ROLE_WAREHOUSE_STAFF   = "WAREHOUSE_STAFF";

    private AppConstants() {}
}
