package service;

import model.AuditLog;

import java.util.List;

public interface AuditLogService {
    void log(Integer userId, String username, String action,
             String entityType, String entityId, String description);
    List<AuditLog> getAllLogs(int page, int pageSize);
    List<AuditLog> getLogsByEntity(String entityType, String entityId);
    int getTotalCount();
}
