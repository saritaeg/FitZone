package es.safareyes.fitzone.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class AccesoAdminDTO {

    private LocalDate fecha;
    private LocalDateTime horaEntrada;

    private String nombreSocio;
    private String apellidosSocio;
    private String dni;

    private String tipo;
    private String resultado;
    private String motivo;
}