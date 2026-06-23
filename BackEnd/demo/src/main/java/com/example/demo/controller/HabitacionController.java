package com.example.demo.controller;

import com.example.demo.model.Habitacion;
import com.example.demo.repository.HabitacionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/habitaciones")
public class HabitacionController {

    @Autowired
    private HabitacionRepository habitacionRepository;

    // OBTENER TODAS LAS HABITACIONES
    // Como configuramos en SecurityConfig, esta ruta requiere rol ADMIN
    @GetMapping
    public ResponseEntity<List<Habitacion>> obtenerTodas() {
        List<Habitacion> habitaciones = habitacionRepository.findAll();
        return ResponseEntity.ok(habitaciones);
    }

    // CREAR UNA NUEVA HABITACIÓN
    @PostMapping
    public ResponseEntity<Habitacion> crearHabitacion(@RequestBody Habitacion habitacion) {
        Habitacion nueva = habitacionRepository.save(habitacion);
        return ResponseEntity.ok(nueva);
    }
}