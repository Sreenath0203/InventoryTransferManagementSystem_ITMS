package service;

import dao.UserDAO;
import dao.UserDAOImpl;
import dto.LoginResponse;
import exception.InvalidDataException;
import exception.RecordNotFoundException;
import model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import security.JwtUtil;
import security.PasswordUtil;

import java.util.List;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserDAO userDAO;

    @Autowired
    private JwtUtil jwtUtil;

    public AuthServiceImpl() {
        this.userDAO = new UserDAOImpl();
    }

    @Override
    public LoginResponse login(String username, String password) throws InvalidDataException {
        if (username == null || username.isBlank())
            throw new InvalidDataException("Username is required.");
        if (password == null || password.isBlank())
            throw new InvalidDataException("Password is required.");

        User user = userDAO.findByUsername(username.trim());
        if (user == null)
            throw new InvalidDataException("Invalid username or password.");

        if (!PasswordUtil.checkPassword(password, user.getPasswordHash()))
            throw new InvalidDataException("Invalid username or password.");

        String token = jwtUtil.generateToken(user.getUserId(), user.getUsername(), user.getRole());
        return new LoginResponse(token, user.getUserId(), user.getUsername(), user.getFullName(), user.getRole());
    }

    @Override
    public User getUserById(int userId) throws RecordNotFoundException {
        User user = userDAO.findById(userId);
        if (user == null)
            throw new RecordNotFoundException("User with ID " + userId + " not found.");
        // Never return password hash to clients
        user.setPasswordHash(null);
        return user;
    }

    @Override
    public List<User> getAllUsers() {
        List<User> users = userDAO.getAllUsers();
        users.forEach(u -> u.setPasswordHash(null));
        return users;
    }

    @Override
    public boolean createUser(User user) throws InvalidDataException {
        if (user.getUsername() == null || user.getUsername().isBlank())
            throw new InvalidDataException("Username is required.");
        if (user.getPasswordHash() == null || user.getPasswordHash().isBlank())
            throw new InvalidDataException("Password is required.");
        if (user.getFullName() == null || user.getFullName().isBlank())
            throw new InvalidDataException("Full name is required.");
        if (user.getEmail() == null || user.getEmail().isBlank())
            throw new InvalidDataException("Email is required.");

        // Hash the plain password before storing
        user.setPasswordHash(PasswordUtil.hashPassword(user.getPasswordHash()));
        return userDAO.createUser(user);
    }

    @Override
    public boolean updateUser(User user) throws InvalidDataException, RecordNotFoundException {
        User existing = userDAO.findById(user.getUserId());
        if (existing == null)
            throw new RecordNotFoundException("User not found.");
        return userDAO.updateUser(user);
    }

    @Override
    public boolean deactivateUser(int userId) throws RecordNotFoundException {
        User existing = userDAO.findById(userId);
        if (existing == null)
            throw new RecordNotFoundException("User not found.");
        return userDAO.deactivateUser(userId);
    }
}
