package com.example.demo.repository;

import com.example.demo.model.Reservacion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReservacionRepository extends JpaRepository<Reservacion, Long> {
    
    List<Reservacion> findByUsuario_Username(String username);

    List<Reservacion> findByHabitacionIdAndEstadoNot(Long habitacionId, String estado);
    
}