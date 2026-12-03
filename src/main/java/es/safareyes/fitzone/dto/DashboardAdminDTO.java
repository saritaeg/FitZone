package es.safareyes.fitzone.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class DashboardAdminDTO {

    private long personasDentro;
    private int aforoMaximo;

    private long sociosActivos;
    private long sociosInactivos;

    private long cuotasPendientes;

    private BigDecimal ingresosMes;
}