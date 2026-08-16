package com.inventory.controller;

import dto.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import model.AuditLog;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import service.AuditLogService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/audit-logs")
public class AuditLogController {

    @Autowired
    private AuditLogService auditLogService;

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> getLogs(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int pageSize,
            HttpServletRequest request) {

        // Only ADMINs should see audit logs — enforced at frontend too
        String role = (String) request.getAttribute("role");
        if (!"ADMIN".equals(role)) {
            return ResponseEntity.status(403).body(ApiResponse.error("Access denied."));
        }

        List<AuditLog> logs = auditLogService.getAllLogs(page, pageSize);
        int total = auditLogService.getTotalCount();
        Map<String, Object> result = new HashMap<>();
        result.put("logs", logs);
        result.put("total", total);
        result.put("page", page);
        result.put("pageSize", pageSize);
        return ResponseEntity.ok(ApiResponse.ok(result));
    }

    @GetMapping("/entity")
    public ResponseEntity<ApiResponse<List<AuditLog>>> getLogsByEntity(
            @RequestParam String entityType,
            @RequestParam String entityId) {
        return ResponseEntity.ok(ApiResponse.ok(auditLogService.getLogsByEntity(entityType, entityId)));
    }
}
