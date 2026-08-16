package dao;

import db.DBConnection;
import model.Warehouse;
import org.springframework.stereotype.Repository;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@Repository
public class WarehouseDAOImpl implements WarehouseDAO {

    private Warehouse mapRow(ResultSet rs) throws SQLException {
        Warehouse w = new Warehouse();
        w.setWarehouseId(rs.getInt("warehouse_id"));
        w.setName(rs.getString("name"));
        w.setLocation(rs.getString("location"));
        w.setManagerName(rs.getString("manager_name"));
        w.setContactPhone(rs.getString("contact_phone"));
        w.setActive(rs.getBoolean("active"));
        Timestamp ca = rs.getTimestamp("created_at");
        if (ca != null) w.setCreatedAt(ca.toString());
        return w;
    }

    @Override
    public List<Warehouse> getAllWarehouses() {
        List<Warehouse> list = new ArrayList<>();
        String sql = "SELECT w.*, " +
                     "  (SELECT COUNT(DISTINCT it.transfer_id) FROM inventory_transfers it WHERE it.destination_location = w.name AND it.status IN ('APPROVED','IN_TRANSIT')) AS incoming, " +
                     "  (SELECT COUNT(DISTINCT it.transfer_id) FROM inventory_transfers it WHERE it.source_location = w.name AND it.status IN ('APPROVED','IN_TRANSIT')) AS outgoing " +
                     "FROM warehouses w WHERE w.active = 1 ORDER BY w.name";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                Warehouse w = mapRow(rs);
                w.setIncomingTransfers(rs.getInt("incoming"));
                w.setOutgoingTransfers(rs.getInt("outgoing"));
                list.add(w);
            }
        } catch (SQLException e) { e.printStackTrace(); }
        return list;
    }

    @Override
    public Warehouse getWarehouseById(int warehouseId) {
        String sql = "SELECT w.*, " +
                     "  (SELECT COUNT(DISTINCT it.transfer_id) FROM inventory_transfers it WHERE it.destination_location = w.name AND it.status IN ('APPROVED','IN_TRANSIT')) AS incoming, " +
                     "  (SELECT COUNT(DISTINCT it.transfer_id) FROM inventory_transfers it WHERE it.source_location = w.name AND it.status IN ('APPROVED','IN_TRANSIT')) AS outgoing " +
                     "FROM warehouses w WHERE w.warehouse_id = ?";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, warehouseId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    Warehouse w = mapRow(rs);
                    w.setIncomingTransfers(rs.getInt("incoming"));
                    w.setOutgoingTransfers(rs.getInt("outgoing"));
                    return w;
                }
            }
        } catch (SQLException e) { e.printStackTrace(); }
        return null;
    }

    @Override
    public boolean createWarehouse(Warehouse warehouse) {
        String sql = "INSERT INTO warehouses (name, location, manager_name, contact_phone) VALUES (?,?,?,?)";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, warehouse.getName());
            ps.setString(2, warehouse.getLocation());
            ps.setString(3, warehouse.getManagerName());
            ps.setString(4, warehouse.getContactPhone());
            return ps.executeUpdate() > 0;
        } catch (SQLException e) { e.printStackTrace(); return false; }
    }

    @Override
    public boolean updateWarehouse(Warehouse warehouse) {
        String sql = "UPDATE warehouses SET name=?, location=?, manager_name=?, contact_phone=? WHERE warehouse_id=?";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, warehouse.getName());
            ps.setString(2, warehouse.getLocation());
            ps.setString(3, warehouse.getManagerName());
            ps.setString(4, warehouse.getContactPhone());
            ps.setInt(5, warehouse.getWarehouseId());
            return ps.executeUpdate() > 0;
        } catch (SQLException e) { e.printStackTrace(); return false; }
    }
}
