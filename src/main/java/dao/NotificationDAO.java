package dao;

import model.Notification;

import java.util.List;

public interface NotificationDAO {
    boolean createNotification(Notification notification);
    List<Notification> getNotificationsByUser(int userId, int limit, int offset);
    List<Notification> getAllNotifications(int limit, int offset);
    boolean markAsRead(int notificationId);
    boolean markAllAsReadForUser(int userId);
    int getUnreadCount(int userId);
    int getTotalCount();
}
