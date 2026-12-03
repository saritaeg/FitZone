
package es.safareyes.fitzone.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class DashboardSocioDTO {

    private SocioDTO socio;
    private PlanSocioDTO plan;
    private List<CuotaSocioDTO> cuotas;
    private List<ActividadDTO> actividades;
    private List<ReservaSocioDTO> reservas;
}
