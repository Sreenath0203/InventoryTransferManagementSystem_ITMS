package service;

import dao.AuditLogDAO;
import dao.AuditLogDAOImpl;
import model.AuditLog;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditLogServiceImpl implements AuditLogService {

    private final AuditLogDAO auditLogDAO;

    public AuditLogServiceImpl() {
        this.auditLogDAO = new AuditLogDAOImpl();
    }

    @Override
    public void log(Integer userId, String username, String action,
                    String entityType, String entityId, String description) {
        AuditLog log = new AuditLog(userId, username, action, entityType, entityId, description);
        auditLogDAO.createLog(log);
    }

    @Override
    public List<AuditLog> getAllLogs(int page, int pageSize) {
        int offset = (page - 1) * pageSize;
        return auditLogDAO.getAllLogs(pageSize, offset);
    }

    @Override
    public List<AuditLog> getLogsByEntity(String entityType, String entityId) {
        return auditLogDAO.getLogsByEntity(entityType, entityId);
    }

    @Override
    public int getTotalCount() {
        return auditLogDAO.getTotalCount();
    }
}
