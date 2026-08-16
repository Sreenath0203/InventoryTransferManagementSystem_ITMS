package com.inventory;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan({
        "com.inventory",
        "service",
        "dao",
        "exception",
        "security",
        "config"
})
public class InventoryTransferApplication {

    public static void main(String[] args) {
        SpringApplication.run(
                InventoryTransferApplication.class,
                args
        );
    }
}
