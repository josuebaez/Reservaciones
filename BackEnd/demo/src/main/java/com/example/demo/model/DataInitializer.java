package com.example.demo.model;

import com.example.demo.repository.HabitacionRepository;
import com.example.demo.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.HashSet;
import java.util.Set;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(UsuarioRepository usuarioRepo, HabitacionRepository habitacionRepo, PasswordEncoder encoder) {
        return args -> {
            // 1. Crear Roles
            Rol adminRol = new Rol();
            adminRol.setNombre("ROLE_ADMIN");
            
            Rol userRol = new Rol();
            userRol.setNombre("ROLE_USUARIO");

            // 2. Crear Usuarios
            if (usuarioRepo.findByUsername("admin").isEmpty()) {
                Usuario admin = new Usuario();
                admin.setUsername("admin");
                admin.setPassword(encoder.encode("12345"));
                Set<Rol> rolesAdmin = new HashSet<>();
                rolesAdmin.add(adminRol);
                admin.setRoles(rolesAdmin);
                usuarioRepo.save(admin);
            }

            if (usuarioRepo.findByUsername("juan").isEmpty()) {
                Usuario juan = new Usuario();
                juan.setUsername("juan");
                juan.setPassword(encoder.encode("12345"));
                Set<Rol> rolesUser = new HashSet<>();
                rolesUser.add(userRol);
                juan.setRoles(rolesUser);
                usuarioRepo.save(juan);
            }

            // 3. Crear algunas habitaciones
            if (habitacionRepo.count() == 0) {
                Habitacion h1 = new Habitacion();
                h1.setNumero("101");
                h1.setTipo("SIMPLE");
                h1.setPrecio(new java.math.BigDecimal("50.00"));
                h1.setEstado("DISPONIBLE");
                habitacionRepo.save(h1);

                Habitacion h2 = new Habitacion();
                h2.setNumero("102");
                h2.setTipo("DOBLE");
                h2.setPrecio(new java.math.BigDecimal("80.00"));
                h2.setEstado("DISPONIBLE");
                habitacionRepo.save(h2);
            }
        };
    }
}