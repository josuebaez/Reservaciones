package com.example.demo.controller;

import com.example.demo.model.Reservacion;
import com.example.demo.service.ReservacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservaciones")
public class ReservacionController {

    @Autowired
    private ReservacionService reservacionService;

    // CREAR RESERVA (Solo puede un usuario logueado)
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'USUARIO')")
    public ResponseEntity<Reservacion> crearReserva(@RequestBody Reservacion reservacion, Authentication auth) {
        // auth.getName() obtiene el username del token
        Reservacion nueva = reservacionService.crearReserva(reservacion, auth.getName());
        return ResponseEntity.ok(nueva);
    }

    // VER TODAS LAS RESERVAS (Solo el ADMIN)
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Reservacion>> listarTodas() {
        return ResponseEntity.ok(reservacionService.obtenerTodas());
    }

    // VER MIS RESERVAS (Cualquier usuario logueado ve las suyas)
    @GetMapping("/mis-reservas")
    @PreAuthorize("hasAnyRole('ADMIN', 'USUARIO')")
    public ResponseEntity<List<Reservacion>> misReservas(Authentication auth) {
        return ResponseEntity.ok(reservacionService.obtenerReservasPorUsuario(auth.getName()));
    }

    // CANCELAR RESERVA
    @PutMapping("/{id}/cancelar")
    @PreAuthorize("hasAnyRole('ADMIN', 'USUARIO')")
    public ResponseEntity<String> cancelarReserva(@PathVariable Long id) {
        reservacionService.cancelarReserva(id);
        return ResponseEntity.ok("Reserva cancelada y habitación disponible nuevamente");
    }

    // REAGENDAR / ACTUALIZAR RESERVA
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'USUARIO')")
    public ResponseEntity<Reservacion> actualizarReserva(@PathVariable Long id, @RequestBody Reservacion reservacion) {
        Reservacion actualizada = reservacionService.actualizarReserva(id, reservacion);
        return ResponseEntity.ok(actualizada);
    }
}