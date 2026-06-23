package com.medprocurehub.repository;

import com.medprocurehub.entity.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SupplierRepository extends JpaRepository<Supplier, Long> {
    Optional<Supplier> findByUserEmail(String email);
    Optional<Supplier> findByUser_Id(Long userId);
}
