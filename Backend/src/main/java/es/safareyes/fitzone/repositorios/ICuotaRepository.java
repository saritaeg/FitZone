package es.safareyes.fitzone.repositorios;

import es.safareyes.fitzone.dto.CuotaPendienteDTO;
import es.safareyes.fitzone.modelos.Cuota;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ICuotaRepository extends JpaRepository<Cuota, Integer> {
    // Buscar todas las cuotas de un socio
    List<Cuota> findBySocio_IdOrderByAnioDescMesDesc(Integer idSocio);
    @Query(
            value = "SELECT * FROM cuota WHERE id_socio = :idSocio ORDER BY anio DESC, mes DESC",
            countQuery = "SELECT COUNT(*) FROM cuota WHERE id_socio = :idSocio",
            nativeQuery = true
    )
    Page<Cuota> buscarCuotasPorSocio(
            @Param("idSocio") Integer idSocio,
            Pageable pageable
    );

    @Query(
            value = "SELECT c.id AS id, c.mes AS mes, c.anio AS \"año\", " +
                    "c.importe AS importe, s.nombre AS nombre, " +
                    "s.apellidos AS apellidos, s.dni AS dni " +
                    "FROM cuota c " +
                    "JOIN socio s ON c.id_socio = s.id " +
                    "WHERE c.estado = 'PENDIENTE' " +
                    "AND c.mes = :mes AND c.anio = :anio",
            nativeQuery = true
    )
    List<CuotaPendienteDTO> buscarCuotasPendientes(
            @Param("mes") Integer mes,
            @Param("anio") Integer anio
    );

    // Comprobar si el socio ya tiene una cuota de ese mes y año
    boolean existsBySocio_IdAndMesAndAnio(Integer idSocio, Integer mes, Integer anio);
    boolean existsBySocio_IdAndMesAndAnioAndEstado(
            Integer idSocio,
            Integer mes,
            Integer anio,
            Cuota.EstadoCuota estado
    );
    // Contar cuotas pendientes de un mes
    @Query(value = "SELECT COUNT(*) FROM cuota " +
            "WHERE estado = 'PENDIENTE' AND mes = :mes AND anio = :anio",
            nativeQuery = true)
    long contarCuotasPendientesDelMes(
            @Param("mes") Integer mes,
            @Param("anio") Integer anio
    );

    // Sumar ingresos de las cuotas pagadas de un mes
    @Query(value = "SELECT COALESCE(SUM(importe), 0) FROM cuota " +
            "WHERE estado = 'PAGADO' AND mes = :mes AND anio = :anio",
            nativeQuery = true)
    java.math.BigDecimal sumarIngresosCuotasPagadasDelMes(
            @Param("mes") Integer mes,
            @Param("anio") Integer anio
    );


}