package util;

public class MenuUtil {

    private MenuUtil() {
        // Prevent object creation
    }

    public static void displayMainMenu() {

        System.out.println();
        System.out.println("======================================");
        System.out.println("   INVENTORY TRANSFER MANAGEMENT");
        System.out.println("======================================");
        System.out.println("1. Create Transfer");
        System.out.println("2. View All Transfers");
        System.out.println("3. View Transfer By ID");
        System.out.println("4. Update Transfer Status");
        System.out.println("5. Delete Failed Transfer");
        System.out.println("6. Exit");
        System.out.println("======================================");
    }

    public static void displayStatusMenu() {

        System.out.println();
        System.out.println("Available statuses:");
        System.out.println("1. PENDING");
        System.out.println("2. IN_TRANSIT");
        System.out.println("3. COMPLETED");
        System.out.println("4. FAILED");
    }
}