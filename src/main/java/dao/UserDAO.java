package dao;

import model.User;

import java.util.List;

public interface UserDAO {
    User findByUsername(String username);
    User findById(int userId);
    List<User> getAllUsers();
    boolean createUser(User user);
    boolean updateUser(User user);
    boolean deactivateUser(int userId);
}
