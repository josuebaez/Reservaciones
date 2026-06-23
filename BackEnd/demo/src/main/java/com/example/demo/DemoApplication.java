package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication
public class DemoApplication {

    public static void main(String[] args) {
        
        // --- CÓDIGO TEMPORAL PARA GENERAR EL HASH ---
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String hashReal = encoder.encode("12345");
        System.out.println("\n====================================");
        System.out.println("COPIA ESTE HASH DE ABAJO:");
        System.out.println(hashReal); 
        System.out.println("====================================\n");
        // --------------------------------------------

        SpringApplication.run(DemoApplication.class, args);
    }
}