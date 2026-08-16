package service;

import constants.AppConstants;
import dao.TransferDAO;
import dao.TransferDAOImpl;
import exception.InvalidDataException;
import exception.RecordNotFoundException;
import model.InventoryTransfer;
import util.ValidationUtil;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransferServiceImpl implements TransferService {

    private final TransferDAO transferDAO;

    public TransferServiceImpl() {
        this.transferDAO = new TransferDAOImpl();
    }

    @Override
    public boolean createTransfer(InventoryTransfer transfer)
            throws InvalidDataException {

        validateTransfer(transfer);

        return transferDAO.createTransfer(transfer);
    }

    @Override
    public List<InventoryTransfer> getAllTransfers() {

        return transferDAO.getAllTransfers();
    }

    @Override
    public InventoryTransfer getTransferById(int transferId)
            throws InvalidDataException,
            RecordNotFoundException {

        if (transferId <= 0) {
            throw new InvalidDataException(
                    "Transfer ID must be greater than zero."
            );
        }

        InventoryTransfer transfer =
                transferDAO.getTransferById(transferId);

        if (transfer == null) {
            throw new RecordNotFoundException(
                    "Transfer with ID "
                            + transferId
                            + " was not found."
            );
        }

        return transfer;
    }

    @Override
    public boolean updateTransferStatus(
            int transferId,
            String status)
            throws InvalidDataException,
            RecordNotFoundException {

        if (transferId <= 0) {
            throw new InvalidDataException(
                    "Transfer ID must be greater than zero."
            );
        }

        if (!ValidationUtil.isValidStatus(status)) {
            throw new InvalidDataException(
                    "Invalid transfer status."
            );
        }

        InventoryTransfer transfer =
                transferDAO.getTransferById(transferId);

        if (transfer == null) {
            throw new RecordNotFoundException(
                    "Transfer with ID "
                            + transferId
                            + " was not found."
            );
        }

        return transferDAO.updateTransferStatus(
                transferId,
                status
        );
    }

    @Override
    public boolean deleteTransfer(int transferId)
            throws InvalidDataException,
            RecordNotFoundException {

        if (transferId <= 0) {
            throw new InvalidDataException(
                    "Transfer ID must be greater than zero."
            );
        }

        InventoryTransfer transfer =
                transferDAO.getTransferById(transferId);

        if (transfer == null) {
            throw new RecordNotFoundException(
                    "Transfer with ID "
                            + transferId
                            + " was not found."
            );
        }

        if (!AppConstants.STATUS_FAILED.equalsIgnoreCase(
                transfer.getStatus())) {

            throw new InvalidDataException(
                    "Only FAILED transfers can be deleted."
            );
        }

        return transferDAO.deleteTransfer(transferId);
    }

    private void validateTransfer(
            InventoryTransfer transfer)
            throws InvalidDataException {

        if (transfer == null) {
            throw new InvalidDataException(
                    "Transfer data cannot be null."
            );
        }

        if (ValidationUtil.isEmpty(
                transfer.getItemName())) {

            throw new InvalidDataException(
                    "Item name cannot be empty."
            );
        }

        if (!ValidationUtil.isPositive(
                transfer.getQuantity())) {

            throw new InvalidDataException(
                    "Quantity must be greater than zero."
            );
        }

        if (ValidationUtil.isEmpty(
                transfer.getSourceLocation())) {

            throw new InvalidDataException(
                    "Source location cannot be empty."
            );
        }

        if (ValidationUtil.isEmpty(
                transfer.getDestinationLocation())) {

            throw new InvalidDataException(
                    "Destination location cannot be empty."
            );
        }

        if (transfer.getSourceLocation()
                .equalsIgnoreCase(
                        transfer.getDestinationLocation())) {

            throw new InvalidDataException(
                    "Source and destination cannot be the same."
            );
        }

        if (!ValidationUtil.isValidStatus(
                transfer.getStatus())) {

            throw new InvalidDataException(
                    "Invalid transfer status."
            );
        }
    }
}