package com.inventory.controller;

import dao.TransferDAOImpl;
import dto.ApiResponse;
import dto.DashboardStats;
import model.InventoryTransfer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import service.InventoryService;
import service.TransferService;
import service.WarehouseService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private TransferService transferService;

    @Autowired
    private InventoryService inventoryService;

    @Autowired
    private WarehouseService warehouseService;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<DashboardStats>> getDashboardStats() {
        List<InventoryTransfer> all = transferService.getAllTransfers();

        DashboardStats stats = new DashboardStats();
        stats.setTotalTransfers(all.size());
        stats.setRequestedTransfers((int) all.stream().filter(t -> "REQUESTED".equals(t.getStatus())).count());
        stats.setPendingTransfers((int) all.stream().filter(t -> "PENDING".equals(t.getStatus())).count());
        stats.setApprovedTransfers((int) all.stream().filter(t -> "APPROVED".equals(t.getStatus())).count());
        stats.setInTransitTransfers((int) all.stream().filter(t -> "IN_TRANSIT".equals(t.getStatus())).count());
        stats.setReceivedTransfers((int) all.stream().filter(t -> "RECEIVED".equals(t.getStatus())).count());
        stats.setCompletedTransfers((int) all.stream().filter(t -> "COMPLETED".equals(t.getStatus())).count());
        stats.setCancelledTransfers((int) all.stream().filter(t -> "CANCELLED".equals(t.getStatus())).count());
        stats.setRejectedTransfers((int) all.stream().filter(t -> "REJECTED".equals(t.getStatus())).count());
        stats.setFailedTransfers((int) all.stream().filter(t -> "FAILED".equals(t.getStatus())).count());
        stats.setTotalItems(inventoryService.getTotalItems());
        stats.setTotalWarehouses(warehouseService.getAllWarehouses().size());
        stats.setLowStockItems(inventoryService.getLowStockCount());
        stats.setOutOfStockItems(inventoryService.getOutOfStockCount());

        return ResponseEntity.ok(ApiResponse.ok(stats));
    }

    @GetMapping("/transfers/by-status")
    public ResponseEntity<ApiResponse<Map<String, Long>>> getTransfersByStatus() {
        List<InventoryTransfer> all = transferService.getAllTransfers();
        Map<String, Long> counts = new HashMap<>();
        all.forEach(t -> counts.merge(t.getStatus(), 1L, Long::sum));
        return ResponseEntity.ok(ApiResponse.ok(counts));
    }

    @GetMapping("/transfers/by-date")
    public ResponseEntity<ApiResponse<Map<String, Long>>> getTransfersByDate() {
        List<InventoryTransfer> all = transferService.getAllTransfers();
        Map<String, Long> counts = new java.util.TreeMap<>();
        all.forEach(t -> {
            if (t.getTransferDate() != null) {
                counts.merge(t.getTransferDate(), 1L, Long::sum);
            }
        });
        return ResponseEntity.ok(ApiResponse.ok(counts));
    }
}
