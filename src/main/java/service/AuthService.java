package service;

import dto.LoginResponse;
import exception.InvalidDataException;
import exception.RecordNotFoundException;
import model.User;

import java.util.List;

public interface AuthService {
    LoginResponse login(String username, String password) throws InvalidDataException;
    User getUserById(int userId) throws RecordNotFoundException;
    List<User> getAllUsers();
    boolean createUser(User user) throws InvalidDataException;
    boolean updateUser(User user) throws InvalidDataException, RecordNotFoundException;
    boolean deactivateUser(int userId) throws RecordNotFoundException;
}
