package service;

import model.Notification;

import java.util.List;

public interface NotificationService {
    void notify(Integer userId, String title, String message, String type, String priority,
                String entityType, String entityId);
    List<Notification> getForUser(int userId, int page, int pageSize);
    List<Notification> getAll(int page, int pageSize);
    boolean markAsRead(int notificationId);
    boolean markAllAsReadForUser(int userId);
    int getUnreadCount(int userId);
    int getTotalCount();
}
