package com.inventory.controller;

import dto.ApiResponse;
import exception.InvalidDataException;
import exception.RecordNotFoundException;
import model.Warehouse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import service.WarehouseService;

import java.util.List;

@RestController
@RequestMapping("/api/warehouses")
public class WarehouseController {

    @Autowired
    private WarehouseService warehouseService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Warehouse>>> getAllWarehouses() {
        return ResponseEntity.ok(ApiResponse.ok(warehouseService.getAllWarehouses()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Warehouse>> getWarehouseById(@PathVariable int id) {
        try {
            return ResponseEntity.ok(ApiResponse.ok(warehouseService.getWarehouseById(id)));
        } catch (RecordNotFoundException e) {
            return ResponseEntity.status(404).body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Boolean>> createWarehouse(@RequestBody Warehouse warehouse) {
        try {
            boolean result = warehouseService.createWarehouse(warehouse);
            return ResponseEntity.ok(ApiResponse.ok("Warehouse created.", result));
        } catch (InvalidDataException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Boolean>> updateWarehouse(@PathVariable int id, @RequestBody Warehouse warehouse) {
        try {
            warehouse.setWarehouseId(id);
            boolean result = warehouseService.updateWarehouse(warehouse);
            return ResponseEntity.ok(ApiResponse.ok("Warehouse updated.", result));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
