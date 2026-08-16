package service;

import exception.InvalidDataException;
import exception.RecordNotFoundException;
import model.InventoryTransfer;

import java.util.List;

public interface TransferService {

    boolean createTransfer(
            InventoryTransfer transfer)
            throws InvalidDataException;

    List<InventoryTransfer> getAllTransfers();

    InventoryTransfer getTransferById(
            int transferId)
            throws InvalidDataException,
            RecordNotFoundException;

    boolean updateTransferStatus(
            int transferId,
            String status)
            throws InvalidDataException,
            RecordNotFoundException;

    boolean deleteTransfer(
            int transferId)
            throws InvalidDataException,
            RecordNotFoundException;
}