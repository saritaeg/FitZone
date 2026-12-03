
package es.safareyes.fitzone.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ReservaSocioDTO {

    private String actividad;
    private String dia;
    private String hora;
    private String estado;
}
