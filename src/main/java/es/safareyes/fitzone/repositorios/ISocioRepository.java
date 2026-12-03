package es.safareyes.fitzone.repositorios;

import es.safareyes.fitzone.modelos.Socio;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface ISocioRepository extends JpaRepository<Socio, Integer> {

    @Query(
            value = "SELECT * FROM socio " +
                    "WHERE (:nombre IS NULL OR LOWER(nombre) LIKE LOWER(CONCAT('%', :nombre, '%'))) " +
                    "AND (:apellidos IS NULL OR LOWER(apellidos) LIKE LOWER(CONCAT('%', :apellidos, '%'))) " +
                    "AND (:activo IS NULL OR activo = :activo)",
            countQuery = "SELECT COUNT(*) FROM socio " +
                    "WHERE (:nombre IS NULL OR LOWER(nombre) LIKE LOWER(CONCAT('%', :nombre, '%'))) " +
                    "AND (:apellidos IS NULL OR LOWER(apellidos) LIKE LOWER(CONCAT('%', :apellidos, '%'))) " +
                    "AND (:activo IS NULL OR activo = :activo)",
            nativeQuery = true
    )
    Page<Socio> buscarSocios(
            @Param("nombre") String nombre,
            @Param("apellidos") String apellidos,
            @Param("activo") String activo,
            Pageable pageable
    );

    @Query(
            value = "SELECT * FROM socio WHERE id = :id",
            nativeQuery = true
    )
    Optional<Socio> buscarPorId(@Param("id") Integer id);

    boolean existsByDni(String dni);

    boolean existsByEmail(String email);
    // Comprobar si otro socio ya utiliza ese email
    boolean existsByEmailAndIdNot(String email, Integer id);
    // Contar socios activos
    @Query(value = "SELECT COUNT(*) FROM socio WHERE activo = 'ACTIVO'",
            nativeQuery = true)
    long contarSociosActivos();

    // Contar socios inactivos
    @Query(value = "SELECT COUNT(*) FROM socio WHERE activo = 'INACTIVO'",
            nativeQuery = true)
    long contarSociosInactivos();
    // Inactivar socios con dos o más cuotas pendientes
    @Modifying
    @Query(
            value = "UPDATE socio SET activo = 'INACTIVO' " +
                    "WHERE activo = 'ACTIVO' " +
                    "AND id IN (" +
                    "SELECT id_socio FROM cuota " +
                    "WHERE estado = 'PENDIENTE' " +
                    "GROUP BY id_socio " +
                    "HAVING COUNT(*) >= 2)",
            nativeQuery = true
    )
    int inactivarSociosConDosCuotasPendientes();
    Optional<Socio> findByDni(String dni);

    // Buscar el socio asociado a un usuario
    @Query("SELECT s FROM Socio s WHERE s.usuario.nomContraseña = :nomContraseña")
    Optional<Socio> buscarPorNombreUsuario(
            @Param("nomContraseña") String nomContraseña
    );

}