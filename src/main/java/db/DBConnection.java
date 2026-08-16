package db;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {

    private DBConnection() {
        // Prevent object creation
    }

    public static Connection getConnection() throws SQLException {

        return DriverManager.getConnection(
                DBProperties.URL,
                DBProperties.USERNAME,
                DBProperties.PASSWORD
        );
    }
}