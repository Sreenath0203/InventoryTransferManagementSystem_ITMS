package com.inventory.controller;

import constants.AppConstants;
import dto.ApiResponse;
import exception.InvalidDataException;
import exception.RecordNotFoundException;
import jakarta.servlet.http.HttpServletRequest;
import model.InventoryTransfer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import service.AuditLogService;
import service.NotificationService;
import service.TransferService;
import service.TransferServiceImpl;

import java.util.List;

@RestController
@RequestMapping("/api/transfers")
public class TransferController {

    private final TransferService transferService;

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private NotificationService notificationService;

    public TransferController() {
        this.transferService = new TransferServiceImpl();
    }

    // GET all transfers
    @GetMapping
    public ResponseEntity<ApiResponse<List<InventoryTransfer>>> getAllTransfers() {
        return ResponseEntity.ok(ApiResponse.ok(transferService.getAllTransfers()));
    }

    // GET transfer by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<InventoryTransfer>> getTransferById(
            @PathVariable int id) {
        try {
            return ResponseEntity.ok(ApiResponse.ok(transferService.getTransferById(id)));
        } catch (RecordNotFoundException e) {
            return ResponseEntity.status(404).body(ApiResponse.error(e.getMessage()));
        } catch (InvalidDataException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // CREATE transfer
    @PostMapping
    public ResponseEntity<ApiResponse<Boolean>> createTransfer(
            @RequestBody InventoryTransfer transfer,
            HttpServletRequest request) {
        try {
            // Default status to REQUESTED for new transfers
            if (transfer.getStatus() == null || transfer.getStatus().isBlank()) {
                transfer.setStatus(AppConstants.STATUS_REQUESTED);
            }
            boolean result = transferService.createTransfer(transfer);

            // Audit log
            String username = (String) request.getAttribute("username");
            Integer userId = (Integer) request.getAttribute("userId");
            if (result) {
                auditLogService.log(userId, username, "TRANSFER_CREATED", "TRANSFER",
                        null, "New transfer created for item: " + transfer.getItemName());
            }
            return ResponseEntity.ok(ApiResponse.ok("Transfer created successfully.", result));
        } catch (InvalidDataException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // UPDATE transfer status
    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Boolean>> updateStatus(
            @PathVariable int id,
            @RequestParam String status,
            HttpServletRequest request) {
        try {
            boolean result = transferService.updateTransferStatus(id, status);

            // Audit log
            String username = (String) request.getAttribute("username");
            Integer userId = (Integer) request.getAttribute("userId");
            if (result) {
                auditLogService.log(userId, username, "TRANSFER_STATUS_UPDATED", "TRANSFER",
                        String.valueOf(id), "Transfer #" + id + " status updated to " + status);

                // Create notification for relevant status changes
                createStatusNotification(id, status);
            }
            return ResponseEntity.ok(ApiResponse.ok("Status updated to " + status + ".", result));
        } catch (InvalidDataException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        } catch (RecordNotFoundException e) {
            return ResponseEntity.status(404).body(ApiResponse.error(e.getMessage()));
        }
    }

    // DELETE failed transfer
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Boolean>> deleteTransfer(
            @PathVariable int id,
            HttpServletRequest request) {
        try {
            boolean result = transferService.deleteTransfer(id);
            String username = (String) request.getAttribute("username");
            Integer userId = (Integer) request.getAttribute("userId");
            if (result) {
                auditLogService.log(userId, username, "TRANSFER_DELETED", "TRANSFER",
                        String.valueOf(id), "Transfer #" + id + " deleted.");
            }
            return ResponseEntity.ok(ApiResponse.ok("Transfer deleted.", result));
        } catch (InvalidDataException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        } catch (RecordNotFoundException e) {
            return ResponseEntity.status(404).body(ApiResponse.error(e.getMessage()));
        }
    }

    private void createStatusNotification(int transferId, String status) {
        String title, message, type, priority;
        switch (status) {
            case "APPROVED" -> {
                title = "Transfer Approved";
                message = "Transfer #" + transferId + " has been approved.";
                type = "SUCCESS"; priority = "MEDIUM";
            }
            case "REJECTED" -> {
                title = "Transfer Rejected";
                message = "Transfer #" + transferId + " has been rejected.";
                type = "ALERT"; priority = "HIGH";
            }
            case "CANCELLED" -> {
                title = "Transfer Cancelled";
                message = "Transfer #" + transferId + " has been cancelled.";
                type = "WARNING"; priority = "MEDIUM";
            }
            case "IN_TRANSIT" -> {
                title = "Transfer In Transit";
                message = "Transfer #" + transferId + " is now in transit.";
                type = "INFO"; priority = "LOW";
            }
            case "COMPLETED" -> {
                title = "Transfer Completed";
                message = "Transfer #" + transferId + " has been completed successfully.";
                type = "SUCCESS"; priority = "LOW";
            }
            default -> { return; }
        }
        notificationService.notify(null, title, message, type, priority, "TRANSFER", String.valueOf(transferId));
    }
}
