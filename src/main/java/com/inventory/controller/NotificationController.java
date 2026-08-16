package com.inventory.controller;

import dto.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import model.Notification;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import service.NotificationService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> getNotifications(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int pageSize,
            HttpServletRequest request) {

        int userId = (int) request.getAttribute("userId");
        String role = (String) request.getAttribute("role");

        List<Notification> notifications;
        int total;
        if ("ADMIN".equals(role)) {
            notifications = notificationService.getAll(page, pageSize);
            total = notificationService.getTotalCount();
        } else {
            notifications = notificationService.getForUser(userId, page, pageSize);
            total = notificationService.getUnreadCount(userId);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("notifications", notifications);
        result.put("total", total);
        result.put("unreadCount", notificationService.getUnreadCount(userId));
        return ResponseEntity.ok(ApiResponse.ok(result));
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<ApiResponse<Boolean>> markAsRead(@PathVariable int id) {
        return ResponseEntity.ok(ApiResponse.ok(notificationService.markAsRead(id)));
    }

    @PutMapping("/read-all")
    public ResponseEntity<ApiResponse<Boolean>> markAllAsRead(HttpServletRequest request) {
        int userId = (int) request.getAttribute("userId");
        return ResponseEntity.ok(ApiResponse.ok(notificationService.markAllAsReadForUser(userId)));
    }

    @GetMapping("/unread-count")
    public ResponseEntity<ApiResponse<Integer>> getUnreadCount(HttpServletRequest request) {
        int userId = (int) request.getAttribute("userId");
        return ResponseEntity.ok(ApiResponse.ok(notificationService.getUnreadCount(userId)));
    }
}
