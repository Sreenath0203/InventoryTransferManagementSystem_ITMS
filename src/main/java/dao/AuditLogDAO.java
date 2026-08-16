package dao;

import model.AuditLog;

import java.util.List;

public interface AuditLogDAO {
    boolean createLog(AuditLog log);
    List<AuditLog> getAllLogs(int limit, int offset);
    List<AuditLog> getLogsByEntity(String entityType, String entityId);
    int getTotalCount();
}
