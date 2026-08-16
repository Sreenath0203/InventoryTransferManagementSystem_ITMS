package com.inventory.controller;

import dto.ApiResponse;
import model.InventoryItem;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import service.InventoryService;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {

    @Autowired
    private InventoryService inventoryService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<InventoryItem>>> getAllItems() {
        return ResponseEntity.ok(ApiResponse.ok(inventoryService.getAllItems()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<InventoryItem>> getItemById(@PathVariable int id) {
        InventoryItem item = inventoryService.getItemById(id);
        if (item == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(ApiResponse.ok(item));
    }

    @GetMapping("/warehouse/{warehouseId}")
    public ResponseEntity<ApiResponse<List<InventoryItem>>> getItemsByWarehouse(@PathVariable int warehouseId) {
        return ResponseEntity.ok(ApiResponse.ok(inventoryService.getItemsByWarehouse(warehouseId)));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Object>> getInventoryStats() {
        var stats = new java.util.HashMap<String, Integer>();
        stats.put("totalItems", inventoryService.getTotalItems());
        stats.put("lowStockCount", inventoryService.getLowStockCount());
        stats.put("outOfStockCount", inventoryService.getOutOfStockCount());
        return ResponseEntity.ok(ApiResponse.ok(stats));
    }
}
