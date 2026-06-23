package com.example.demo.service;

import com.example.demo.model.Habitacion;
import com.example.demo.model.Reservacion;
import com.example.demo.model.Usuario;
import com.example.demo.repository.HabitacionRepository;
import com.example.demo.repository.ReservacionRepository;
import com.example.demo.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class ReservacionService {

    @Autowired
    private ReservacionRepository reservacionRepository;

    @Autowired
    private HabitacionRepository habitacionRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    // CREAR RESERVA
    @Transactional
    public Reservacion crearReserva(Reservacion reservacion, String username) {
        Usuario usuario = usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Habitacion habitacion = habitacionRepository.findById(reservacion.getHabitacion().getId())
                .orElseThrow(() -> new RuntimeException("Habitación no encontrada"));

        if ("MANTENIMIENTO".equals(habitacion.getEstado())) {
            throw new RuntimeException("La habitación está en mantenimiento");
        }

        if (reservacion.getFechaFin().isBefore(reservacion.getFechaInicio()) || 
            reservacion.getFechaInicio().isBefore(LocalDate.now())) {
            throw new RuntimeException("Fechas inválidas");
        }

        List<Reservacion> reservasExistentes = reservacionRepository
                .findByHabitacionIdAndEstadoNot(habitacion.getId(), "CANCELADA");

        for (Reservacion existente : reservasExistentes) {
            boolean seCruzan = reservacion.getFechaInicio().isBefore(existente.getFechaFin()) && 
                               reservacion.getFechaFin().isAfter(existente.getFechaInicio());
            
            if (seCruzan) {
                throw new RuntimeException("La habitación ya está reservada en esas fechas.");
            }
        }

        reservacion.setUsuario(usuario);
        reservacion.setHabitacion(habitacion);
        reservacion.setEstado("CONFIRMADA");
        
        return reservacionRepository.save(reservacion);
    }

    // VER TODAS LAS RESERVAS
    public List<Reservacion> obtenerTodas() {
        return reservacionRepository.findAll();
    }

    // VER MIS RESERVAS
    public List<Reservacion> obtenerReservasPorUsuario(String username) {
        return reservacionRepository.findByUsuario_Username(username);
    }

    // CANCELAR RESERVA
    @Transactional
    public void cancelarReserva(Long id) {
        Reservacion reserva = reservacionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reserva no encontrada"));
        reserva.setEstado("CANCELADA");
        reservacionRepository.save(reserva);
    }

    // REAGENDAR / ACTUALIZAR RESERVA (EL MÉTODO QUE FALTABA)
    @Transactional
    public Reservacion actualizarReserva(Long id, Reservacion reservacionActualizada) {
        Reservacion existente = reservacionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reserva no encontrada"));

        LocalDate nuevaInicio = reservacionActualizada.getFechaInicio();
        LocalDate nuevaFin = reservacionActualizada.getFechaFin();

        if (nuevaFin.isBefore(nuevaInicio) || nuevaInicio.isBefore(LocalDate.now())) {
            throw new RuntimeException("Fechas inválidas para reagendar");
        }

        List<Reservacion> reservasExistentes = reservacionRepository
                .findByHabitacionIdAndEstadoNot(existente.getHabitacion().getId(), "CANCELADA");

        for (Reservacion r : reservasExistentes) {
            if (!r.getId().equals(id)) {
                boolean seCruzan = nuevaInicio.isBefore(r.getFechaFin()) && nuevaFin.isAfter(r.getFechaInicio());
                if (seCruzan) {
                    throw new RuntimeException("Las nuevas fechas se cruzan con otra reserva.");
                }
            }
        }

        existente.setFechaInicio(nuevaInicio);
        existente.setFechaFin(nuevaFin);
        return reservacionRepository.save(existente);
    }
}