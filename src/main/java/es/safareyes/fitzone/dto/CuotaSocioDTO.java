
package es.safareyes.fitzone.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class CuotaSocioDTO {

    private Integer mes;
    private Integer anio;
    private BigDecimal importe;
    private String estado;
}
