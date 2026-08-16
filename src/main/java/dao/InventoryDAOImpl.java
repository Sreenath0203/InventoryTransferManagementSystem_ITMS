package dao;

import db.DBConnection;
import model.InventoryItem;
import org.springframework.stereotype.Repository;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@Repository
public class InventoryDAOImpl implements InventoryDAO {

    /**
     * Determine stock status based on quantity vs reorder level.
     */
    private String computeStockStatus(int qty, int reorderLevel) {
        if (qty == 0) return "OUT_OF_STOCK";
        if (qty <= reorderLevel / 2) return "CRITICAL";
        if (qty <= reorderLevel) return "LOW_STOCK";
        return "IN_STOCK";
    }

    @Override
    public List<InventoryItem> getAllItems() {
        List<InventoryItem> list = new ArrayList<>();
        // Aggregate total stock across all warehouses
        String sql = "SELECT ii.*, COALESCE(SUM(s.quantity),0) AS total_qty " +
                     "FROM inventory_items ii " +
                     "LEFT JOIN inventory_stock s ON s.item_id = ii.item_id " +
                     "GROUP BY ii.item_id " +
                     "ORDER BY ii.item_name";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                InventoryItem item = mapItem(rs);
                int qty = rs.getInt("total_qty");
                item.setTotalQuantity(qty);
                item.setStockStatus(computeStockStatus(qty, item.getReorderLevel()));
                list.add(item);
            }
        } catch (SQLException e) { e.printStackTrace(); }
        return list;
    }

    @Override
    public List<InventoryItem> getItemsWithStock() {
        return getAllItems();
    }

    @Override
    public InventoryItem getItemById(int itemId) {
        String sql = "SELECT ii.*, COALESCE(SUM(s.quantity),0) AS total_qty " +
                     "FROM inventory_items ii " +
                     "LEFT JOIN inventory_stock s ON s.item_id = ii.item_id " +
                     "WHERE ii.item_id = ? GROUP BY ii.item_id";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, itemId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    InventoryItem item = mapItem(rs);
                    int qty = rs.getInt("total_qty");
                    item.setTotalQuantity(qty);
                    item.setStockStatus(computeStockStatus(qty, item.getReorderLevel()));
                    return item;
                }
            }
        } catch (SQLException e) { e.printStackTrace(); }
        return null;
    }

    @Override
    public List<InventoryItem> getItemsByWarehouse(int warehouseId) {
        List<InventoryItem> list = new ArrayList<>();
        String sql = "SELECT ii.*, s.quantity AS wh_qty, s.warehouse_id, w.name AS warehouse_name " +
                     "FROM inventory_items ii " +
                     "JOIN inventory_stock s ON s.item_id = ii.item_id " +
                     "JOIN warehouses w ON w.warehouse_id = s.warehouse_id " +
                     "WHERE s.warehouse_id = ? " +
                     "ORDER BY ii.item_name";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, warehouseId);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    InventoryItem item = mapItem(rs);
                    int qty = rs.getInt("wh_qty");
                    item.setWarehouseQuantity(qty);
                    item.setWarehouseId(rs.getInt("warehouse_id"));
                    item.setWarehouseName(rs.getString("warehouse_name"));
                    item.setTotalQuantity(qty);
                    item.setStockStatus(computeStockStatus(qty, item.getReorderLevel()));
                    list.add(item);
                }
            }
        } catch (SQLException e) { e.printStackTrace(); }
        return list;
    }

    @Override
    public int getTotalItems() {
        String sql = "SELECT COUNT(*) FROM inventory_items";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            if (rs.next()) return rs.getInt(1);
        } catch (SQLException e) { e.printStackTrace(); }
        return 0;
    }

    @Override
    public int getLowStockCount() {
        // Items where total stock <= reorder_level but > 0
        String sql = "SELECT COUNT(*) FROM (" +
                     "  SELECT ii.item_id, ii.reorder_level, COALESCE(SUM(s.quantity),0) AS total_qty " +
                     "  FROM inventory_items ii LEFT JOIN inventory_stock s ON s.item_id = ii.item_id " +
                     "  GROUP BY ii.item_id, ii.reorder_level" +
                     ") sub WHERE total_qty > 0 AND total_qty <= reorder_level";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            if (rs.next()) return rs.getInt(1);
        } catch (SQLException e) { e.printStackTrace(); }
        return 0;
    }

    @Override
    public int getOutOfStockCount() {
        String sql = "SELECT COUNT(*) FROM (" +
                     "  SELECT ii.item_id, COALESCE(SUM(s.quantity),0) AS total_qty " +
                     "  FROM inventory_items ii LEFT JOIN inventory_stock s ON s.item_id = ii.item_id " +
                     "  GROUP BY ii.item_id" +
                     ") sub WHERE total_qty = 0";
        try (Connection c = DBConnection.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            if (rs.next()) return rs.getInt(1);
        } catch (SQLException e) { e.printStackTrace(); }
        return 0;
    }

    private InventoryItem mapItem(ResultSet rs) throws SQLException {
        InventoryItem item = new InventoryItem();
        item.setItemId(rs.getInt("item_id"));
        item.setSku(rs.getString("sku"));
        item.setItemName(rs.getString("item_name"));
        item.setCategory(rs.getString("category"));
        item.setUnitPrice(rs.getDouble("unit_price"));
        item.setReorderLevel(rs.getInt("reorder_level"));
        Timestamp ca = rs.getTimestamp("created_at");
        if (ca != null) item.setCreatedAt(ca.toString());
        return item;
    }
}
