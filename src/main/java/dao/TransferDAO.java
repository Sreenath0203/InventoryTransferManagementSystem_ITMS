package dao;

import model.InventoryTransfer;

import java.util.List;

public interface TransferDAO {

    boolean createTransfer(InventoryTransfer transfer);

    List<InventoryTransfer> getAllTransfers();

    InventoryTransfer getTransferById(int transferId);

    boolean updateTransferStatus(int transferId, String status);

    boolean deleteTransfer(int transferId);
}