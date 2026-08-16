package dao;

import db.DBConnection;
import model.InventoryTransfer;
import org.springframework.stereotype.Repository;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

@Repository
public class TransferDAOImpl implements TransferDAO {

    @Override
    public boolean createTransfer(InventoryTransfer transfer) {

        String sql = "INSERT INTO inventory_transfers " +
                "(item_name, quantity, source_location, destination_location, transfer_date, status) " +
                "VALUES (?, ?, ?, ?, ?, ?)";

        try (Connection connection = DBConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, transfer.getItemName());
            statement.setInt(2, transfer.getQuantity());
            statement.setString(3, transfer.getSourceLocation());
            statement.setString(4, transfer.getDestinationLocation());
            statement.setString(5, transfer.getTransferDate());
            statement.setString(6, transfer.getStatus());

            int rowsAffected = statement.executeUpdate();

            return rowsAffected > 0;

        } catch (SQLException e) {
            System.out.println("Error while creating transfer.");
            e.printStackTrace();
            return false;
        }
    }

    @Override
    public List<InventoryTransfer> getAllTransfers() {

        List<InventoryTransfer> transfers = new ArrayList<>();

        String sql = "SELECT * FROM inventory_transfers";

        try (Connection connection = DBConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet resultSet = statement.executeQuery()) {

            while (resultSet.next()) {

                InventoryTransfer transfer = new InventoryTransfer();

                transfer.setTransferId(
                        resultSet.getInt("transfer_id")
                );

                transfer.setItemName(
                        resultSet.getString("item_name")
                );

                transfer.setQuantity(
                        resultSet.getInt("quantity")
                );

                transfer.setSourceLocation(
                        resultSet.getString("source_location")
                );

                transfer.setDestinationLocation(
                        resultSet.getString("destination_location")
                );

                transfer.setTransferDate(
                        resultSet.getString("transfer_date")
                );

                transfer.setStatus(
                        resultSet.getString("status")
                );

                transfers.add(transfer);
            }

        } catch (SQLException e) {
            System.out.println("Error while retrieving transfers.");
            e.printStackTrace();
        }

        return transfers;
    }

    @Override
    public InventoryTransfer getTransferById(int transferId) {

        String sql = "SELECT * FROM inventory_transfers " +
                "WHERE transfer_id = ?";

        try (Connection connection = DBConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, transferId);

            try (ResultSet resultSet = statement.executeQuery()) {

                if (resultSet.next()) {

                    InventoryTransfer transfer =
                            new InventoryTransfer();

                    transfer.setTransferId(
                            resultSet.getInt("transfer_id")
                    );

                    transfer.setItemName(
                            resultSet.getString("item_name")
                    );

                    transfer.setQuantity(
                            resultSet.getInt("quantity")
                    );

                    transfer.setSourceLocation(
                            resultSet.getString("source_location")
                    );

                    transfer.setDestinationLocation(
                            resultSet.getString("destination_location")
                    );

                    transfer.setTransferDate(
                            resultSet.getString("transfer_date")
                    );

                    transfer.setStatus(
                            resultSet.getString("status")
                    );

                    return transfer;
                }
            }

        } catch (SQLException e) {
            System.out.println("Error while finding transfer.");
            e.printStackTrace();
        }

        return null;
    }

    @Override
    public boolean updateTransferStatus(
            int transferId,
            String status) {

        String sql = "UPDATE inventory_transfers " +
                "SET status = ? " +
                "WHERE transfer_id = ?";

        try (Connection connection = DBConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, status);
            statement.setInt(2, transferId);

            int rowsAffected = statement.executeUpdate();

            return rowsAffected > 0;

        } catch (SQLException e) {
            System.out.println(
                    "Error while updating transfer status."
            );
            e.printStackTrace();
            return false;
        }
    }

    @Override
    public boolean deleteTransfer(int transferId) {

        String sql = "DELETE FROM inventory_transfers " +
                "WHERE transfer_id = ? AND status = 'FAILED'";

        try (Connection connection = DBConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, transferId);

            int rowsAffected = statement.executeUpdate();

            return rowsAffected > 0;

        } catch (SQLException e) {
            System.out.println("Error while deleting transfer.");
            e.printStackTrace();
            return false;
        }
    }
}