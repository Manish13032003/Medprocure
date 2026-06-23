package com.medprocurehub.controller;

import com.medprocurehub.dto.AuthResponseDto;
import com.medprocurehub.dto.SupplierProfileDto;
import com.medprocurehub.dto.SupplierRegistrationDto;
import com.medprocurehub.dto.SupplierStatusDto;
import com.medprocurehub.dto.SupplierUpdateDto;
import com.medprocurehub.service.SupplierService;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/suppliers")
public class SupplierController {

    private final SupplierService supplierService;

    public SupplierController(SupplierService supplierService) {
        this.supplierService = supplierService;
    }

    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<AuthResponseDto> registerSupplier(
            @Valid @ModelAttribute SupplierRegistrationDto request,
            @RequestPart(value = "gstCertificate", required = false) MultipartFile gstCertificate,
            @RequestPart(value = "panCard", required = false) MultipartFile panCard,
            @RequestPart(value = "drugLicense", required = false) MultipartFile drugLicense,
            @RequestPart(value = "isoCertificate", required = false) MultipartFile isoCertificate,
            @RequestPart(value = "logo", required = false) MultipartFile logo) {
        AuthResponseDto response = supplierService.registerSupplier(request, gstCertificate, panCard, drugLicense, isoCertificate, logo);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<SupplierProfileDto> getSupplierProfile() {
        String email = getCurrentUserEmail();
        return ResponseEntity.ok(supplierService.getSupplierProfile(email));
    }

    @PutMapping(value = "/update", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<SupplierProfileDto> updateSupplier(
            @ModelAttribute SupplierUpdateDto request,
            @RequestPart(value = "gstCertificate", required = false) MultipartFile gstCertificate,
            @RequestPart(value = "panCard", required = false) MultipartFile panCard,
            @RequestPart(value = "drugLicense", required = false) MultipartFile drugLicense,
            @RequestPart(value = "isoCertificate", required = false) MultipartFile isoCertificate,
            @RequestPart(value = "logo", required = false) MultipartFile logo) {
        String email = getCurrentUserEmail();
        return ResponseEntity.ok(supplierService.updateSupplier(email, request, gstCertificate, panCard, drugLicense, isoCertificate, logo));
    }

    @GetMapping("/status")
    @PreAuthorize("hasAnyRole('SUPPLIER', 'ADMIN')")
    public ResponseEntity<SupplierStatusDto> getSupplierStatus() {
        String email = getCurrentUserEmail();
        return ResponseEntity.ok(supplierService.getSupplierStatus(email));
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
