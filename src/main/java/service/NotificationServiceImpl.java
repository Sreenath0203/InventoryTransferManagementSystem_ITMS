package service;

import dao.NotificationDAO;
import dao.NotificationDAOImpl;
import model.Notification;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationServiceImpl implements NotificationService {

    private final NotificationDAO notificationDAO;

    public NotificationServiceImpl() {
        this.notificationDAO = new NotificationDAOImpl();
    }

    @Override
    public void notify(Integer userId, String title, String message, String type, String priority,
                       String entityType, String entityId) {
        Notification n = new Notification(userId, title, message, type, priority, entityType, entityId);
        notificationDAO.createNotification(n);
    }

    @Override
    public List<Notification> getForUser(int userId, int page, int pageSize) {
        int offset = (page - 1) * pageSize;
        return notificationDAO.getNotificationsByUser(userId, pageSize, offset);
    }

    @Override
    public List<Notification> getAll(int page, int pageSize) {
        int offset = (page - 1) * pageSize;
        return notificationDAO.getAllNotifications(pageSize, offset);
    }

    @Override
    public boolean markAsRead(int notificationId) {
        return notificationDAO.markAsRead(notificationId);
    }

    @Override
    public boolean markAllAsReadForUser(int userId) {
        return notificationDAO.markAllAsReadForUser(userId);
    }

    @Override
    public int getUnreadCount(int userId) {
        return notificationDAO.getUnreadCount(userId);
    }

    @Override
    public int getTotalCount() {
        return notificationDAO.getTotalCount();
    }
}
