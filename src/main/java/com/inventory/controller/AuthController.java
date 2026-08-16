package com.inventory.controller;

import dto.ApiResponse;
import dto.LoginRequest;
import dto.LoginResponse;
import exception.InvalidDataException;
import model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import service.AuthService;

import java.util.List;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@RequestBody LoginRequest request) {
        try {
            LoginResponse response = authService.login(request.getUsername(), request.getPassword());
            return ResponseEntity.ok(ApiResponse.ok("Login successful.", response));
        } catch (InvalidDataException e) {
            return ResponseEntity.status(401).body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<User>>> getAllUsers() {
        return ResponseEntity.ok(ApiResponse.ok(authService.getAllUsers()));
    }

    @PostMapping("/users")
    public ResponseEntity<ApiResponse<Boolean>> createUser(@RequestBody User user) {
        try {
            boolean result = authService.createUser(user);
            return ResponseEntity.ok(ApiResponse.ok("User created successfully.", result));
        } catch (InvalidDataException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<ApiResponse<Boolean>> updateUser(@PathVariable int id, @RequestBody User user) {
        try {
            user.setUserId(id);
            boolean result = authService.updateUser(user);
            return ResponseEntity.ok(ApiResponse.ok("User updated.", result));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<ApiResponse<Boolean>> deactivateUser(@PathVariable int id) {
        try {
            boolean result = authService.deactivateUser(id);
            return ResponseEntity.ok(ApiResponse.ok("User deactivated.", result));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
