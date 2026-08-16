import exception.InvalidDataException;
import exception.RecordNotFoundException;
import java.time.LocalDate;
import java.util.List;
import model.InventoryTransfer;
import service.TransferService;
import service.TransferServiceImpl;
import util.InputUtil;
import util.MenuUtil;

public class Main {

    private static final InputUtil input = new InputUtil();

    private static final TransferService transferService =
            new TransferServiceImpl();

    public static void main(String[] args) {

        while (true) {

            MenuUtil.displayMainMenu();

            int choice = input.readInt("Enter your choice: ");

            switch (choice) {

                case 1:
                    createTransfer();
                    break;

                case 2:
                    viewAllTransfers();
                    break;

                case 3:
                    viewTransferById();
                    break;

                case 4:
                    updateTransferStatus();
                    break;

                case 5:
                    deleteFailedTransfer();
                    break;

                case 6:
                    System.out.println(
                            "Thank you for using the system."
                    );
                    return;

                default:
                    System.out.println(
                            "Invalid choice. Please try again."
                    );
            }
        }
    }

    private static void createTransfer() {

        System.out.println();
        System.out.println("---------- CREATE TRANSFER ----------");

        String itemName =
                input.readString("Enter item name: ");

        int quantity =
                input.readInt("Enter quantity: ");

        String sourceLocation =
                input.readString("Enter source location: ");

        String destinationLocation =
                input.readString("Enter destination location: ");

        String transferDate =
                LocalDate.now().toString();

        String status = "PENDING";

        InventoryTransfer transfer =
                new InventoryTransfer(
                        itemName,
                        quantity,
                        sourceLocation,
                        destinationLocation,
                        transferDate,
                        status
                );

        try {

            boolean success =
                    transferService.createTransfer(transfer);

            if (success) {
                System.out.println(
                        "Transfer created successfully."
                );
            } else {
                System.out.println(
                        "Failed to create transfer."
                );
            }

        } catch (InvalidDataException e) {

            System.out.println(
                    "Invalid transfer: "
                            + e.getMessage()
            );
        }
    }

    private static void viewAllTransfers() {

        System.out.println();
        System.out.println("---------- ALL TRANSFERS ----------");

        List<InventoryTransfer> transfers =
                transferService.getAllTransfers();

        if (transfers.isEmpty()) {
            System.out.println("No transfers found.");
            return;
        }

        for (InventoryTransfer transfer : transfers) {

            System.out.println("--------------------------------------");

            System.out.println(
                    "Transfer ID       : "
                            + transfer.getTransferId()
            );

            System.out.println(
                    "Item Name         : "
                            + transfer.getItemName()
            );

            System.out.println(
                    "Quantity          : "
                            + transfer.getQuantity()
            );

            System.out.println(
                    "Source Location   : "
                            + transfer.getSourceLocation()
            );

            System.out.println(
                    "Destination       : "
                            + transfer.getDestinationLocation()
            );

            System.out.println(
                    "Transfer Date     : "
                            + transfer.getTransferDate()
            );

            System.out.println(
                    "Status            : "
                            + transfer.getStatus()
            );
        }

        System.out.println("--------------------------------------");
    }

    private static void viewTransferById() {

        System.out.println();
        System.out.println("---------- VIEW TRANSFER ----------");

        int transferId =
                input.readInt("Enter transfer ID: ");

        try {

            InventoryTransfer transfer =
                    transferService.getTransferById(
                            transferId
                    );

            System.out.println("--------------------------------------");

            System.out.println(
                    "Transfer ID       : "
                            + transfer.getTransferId()
            );

            System.out.println(
                    "Item Name         : "
                            + transfer.getItemName()
            );

            System.out.println(
                    "Quantity          : "
                            + transfer.getQuantity()
            );

            System.out.println(
                    "Source Location   : "
                            + transfer.getSourceLocation()
            );

            System.out.println(
                    "Destination       : "
                            + transfer.getDestinationLocation()
            );

            System.out.println(
                    "Transfer Date     : "
                            + transfer.getTransferDate()
            );

            System.out.println(
                    "Status            : "
                            + transfer.getStatus()
            );

            System.out.println("--------------------------------------");

        } catch (InvalidDataException |
                 RecordNotFoundException e) {

            System.out.println(
                    e.getMessage()
            );
        }
    }

    private static void updateTransferStatus() {

        System.out.println();
        System.out.println("---------- UPDATE STATUS ----------");

        int transferId =
                input.readInt("Enter transfer ID: ");

        try {

            InventoryTransfer transfer =
                    transferService.getTransferById(
                            transferId
                    );

            System.out.println(
                    "Current Status: "
                            + transfer.getStatus()
            );

            MenuUtil.displayStatusMenu();

            int statusChoice =
                    input.readInt("Choose new status: ");

            String newStatus;

            switch (statusChoice) {

                case 1:
                    newStatus = "PENDING";
                    break;

                case 2:
                    newStatus = "IN_TRANSIT";
                    break;

                case 3:
                    newStatus = "COMPLETED";
                    break;

                case 4:
                    newStatus = "FAILED";
                    break;

                default:
                    System.out.println(
                            "Invalid status choice."
                    );
                    return;
            }

            boolean success =
                    transferService.updateTransferStatus(
                            transferId,
                            newStatus
                    );

            if (success) {

                System.out.println(
                        "Transfer status updated successfully."
                );

            } else {

                System.out.println(
                        "Failed to update transfer status."
                );
            }

        } catch (InvalidDataException |
                 RecordNotFoundException e) {

            System.out.println(
                    e.getMessage()
            );
        }
    }

    private static void deleteFailedTransfer() {

        System.out.println();
        System.out.println(
                "---------- DELETE FAILED TRANSFER ----------"
        );

        int transferId =
                input.readInt("Enter transfer ID: ");

        try {

            InventoryTransfer transfer =
                    transferService.getTransferById(
                            transferId
                    );

            if (!"FAILED".equalsIgnoreCase(
                    transfer.getStatus())) {

                System.out.println(
                        "Only FAILED transfers can be deleted."
                );

                return;
            }

            boolean success =
                    transferService.deleteTransfer(
                            transferId
                    );

            if (success) {

                System.out.println(
                        "Failed transfer deleted successfully."
                );

            } else {

                System.out.println(
                        "Failed to delete transfer."
                );
            }

        } catch (InvalidDataException |
                 RecordNotFoundException e) {

            System.out.println(
                    e.getMessage()
            );
        }
    }
}