package com.medprocurehub.controller;

import com.medprocurehub.dto.InventoryUpdateDto;
import com.medprocurehub.dto.ProductRequestDto;
import com.medprocurehub.dto.ProductResponseDto;
import com.medprocurehub.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/products")
    public ResponseEntity<List<ProductResponseDto>> getPublicProducts() {
        return ResponseEntity.ok(productService.getPublicProducts());
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<ProductResponseDto> getPublicProduct(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getPublicProduct(id));
    }

    @GetMapping("/supplier/products")
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<List<ProductResponseDto>> getSupplierProducts() {
        return ResponseEntity.ok(productService.getSupplierProducts(getCurrentUserEmail()));
    }

    @PostMapping(value = "/supplier/products", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<ProductResponseDto> createProduct(
            @Valid @ModelAttribute ProductRequestDto request,
            @RequestPart(value = "images", required = false) List<MultipartFile> images) {
        return ResponseEntity.ok(productService.createProduct(getCurrentUserEmail(), request, images));
    }

    @PutMapping(value = "/supplier/products/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<ProductResponseDto> updateProduct(
            @PathVariable Long id,
            @Valid @ModelAttribute ProductRequestDto request,
            @RequestPart(value = "images", required = false) List<MultipartFile> images) {
        return ResponseEntity.ok(productService.updateProduct(getCurrentUserEmail(), id, request, images));
    }

    @PutMapping("/supplier/products/{id}/inventory")
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<ProductResponseDto> updateInventory(
            @PathVariable Long id,
            @Valid @RequestBody InventoryUpdateDto request) {
        return ResponseEntity.ok(productService.updateInventory(getCurrentUserEmail(), id, request));
    }

    @DeleteMapping("/supplier/products/{id}")
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(getCurrentUserEmail(), id);
        return ResponseEntity.noContent().build();
    }

    private String getCurrentUserEmail() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Object principal = authentication.getPrincipal();
        if (principal instanceof UserDetails) {
            return ((UserDetails) principal).getUsername();
        }
        return principal.toString();
    }
}
