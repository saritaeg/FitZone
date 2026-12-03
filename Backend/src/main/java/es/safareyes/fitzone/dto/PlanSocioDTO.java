
package es.safareyes.fitzone.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class PlanSocioDTO {

    private String nombre;
    private BigDecimal precioMensual;
}
