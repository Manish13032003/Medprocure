package com.medprocurehub.repository;

import com.medprocurehub.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByActiveTrue();
    Optional<Product> findByIdAndActiveTrue(Long id);
    List<Product> findBySupplierUserEmailOrderByCreatedAtDesc(String email);
    Optional<Product> findByIdAndSupplierUserEmail(Long id, String email);
    boolean existsBySku(String sku);
}
