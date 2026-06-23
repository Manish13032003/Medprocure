package com.medprocurehub.service;

import com.medprocurehub.dto.AuthResponseDto;
import com.medprocurehub.dto.SupplierProfileDto;
import com.medprocurehub.dto.SupplierRegistrationDto;
import com.medprocurehub.dto.SupplierStatusDto;
import com.medprocurehub.dto.SupplierUpdateDto;
import com.medprocurehub.entity.Role;
import com.medprocurehub.entity.Supplier;
import com.medprocurehub.entity.SupplierVerificationStatus;
import com.medprocurehub.entity.User;
import com.medprocurehub.entity.UserStatus;
import com.medprocurehub.repository.SupplierRepository;
import com.medprocurehub.repository.UserRepository;
import com.medprocurehub.security.JwtTokenProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class SupplierService {

    private final UserRepository userRepository;
    private final SupplierRepository supplierRepository;
    private final StorageService storageService;
    private final JwtTokenProvider tokenProvider;
    private final PasswordEncoder passwordEncoder;

    public SupplierService(UserRepository userRepository,
                           SupplierRepository supplierRepository,
                           StorageService storageService,
                           JwtTokenProvider tokenProvider,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.supplierRepository = supplierRepository;
        this.storageService = storageService;
        this.tokenProvider = tokenProvider;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public AuthResponseDto registerSupplier(SupplierRegistrationDto request,
                                            MultipartFile gstCertificate,
                                            MultipartFile panCard,
                                            MultipartFile drugLicense,
                                            MultipartFile isoCertificate,
                                            MultipartFile logo) {
        if (request.getRole() != null && request.getRole() != Role.SUPPLIER) {
            throw new IllegalArgumentException("Supplier registration requires supplier role");
        }
        String email = normalize(request.getEmail()).toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email address already in use");
        }

        User user = new User(
                normalize(request.getFullName()),
                email,
                passwordEncoder.encode(request.getPassword()),
                Role.SUPPLIER,
                UserStatus.PENDING
        );
        User savedUser = userRepository.save(user);

        Supplier supplier = new Supplier(
                savedUser,
                normalize(request.getCompanyName()),
                normalize(request.getGstNumber()).toUpperCase(),
                normalize(request.getPanNumber()).toUpperCase(),
                normalize(request.getDrugLicenseNumber()),
                normalizeToNull(request.getIsoCertification()),
                normalize(request.getSupplierType()),
                normalize(request.getBusinessDescription()),
                normalize(request.getAddress()),
                normalizeToNull(request.getCity()),
                normalizeToNull(request.getState()),
                normalizeToNull(request.getCountry()),
                normalizeToNull(request.getPincode()),
                normalize(request.getProductCategories()),
                SupplierVerificationStatus.PENDING
        );

        supplier.setGstCertificatePath(storageService.storeFile(gstCertificate, "gst"));
        supplier.setPanCardPath(storageService.storeFile(panCard, "pan"));
        supplier.setDrugLicensePath(storageService.storeFile(drugLicense, "drug-license"));
        supplier.setIsoCertificatePath(storageService.storeFile(isoCertificate, "iso"));
        supplier.setLogoPath(storageService.storeFile(logo, "logo"));

        supplierRepository.save(supplier);

        String token = tokenProvider.generateToken(savedUser.getEmail());
        return new AuthResponseDto(token, savedUser.getId(), savedUser.getFullName(), savedUser.getEmail(), savedUser.getRole(), SupplierVerificationStatus.PENDING, UserStatus.PENDING);
    }

    public SupplierProfileDto getSupplierProfile(String email) {
        Supplier supplier = supplierRepository.findByUserEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Supplier profile not found"));

        SupplierProfileDto profile = new SupplierProfileDto();
        profile.setSupplierId(supplier.getId());
        profile.setUserId(supplier.getUserId());
        profile.setFullName(supplier.getUser().getFullName());
        profile.setEmail(supplier.getUser().getEmail());
        profile.setCompanyName(supplier.getCompanyName());
        profile.setGstNumber(supplier.getGstNumber());
        profile.setPanNumber(supplier.getPanNumber());
        profile.setDrugLicenseNumber(supplier.getDrugLicenseNumber());
        profile.setIsoCertification(supplier.getIsoCertification());
        profile.setSupplierType(supplier.getSupplierType());
        profile.setBusinessDescription(supplier.getBusinessDescription());
        profile.setAddress(supplier.getAddress());
        profile.setCity(supplier.getCity());
        profile.setState(supplier.getState());
        profile.setCountry(supplier.getCountry());
        profile.setPincode(supplier.getPincode());
        profile.setProductCategories(supplier.getProductCategories());
        profile.setVerificationStatus(supplier.getVerificationStatus());
        profile.setStatus(supplier.getUser().getStatus());
        profile.setGstCertificatePath(supplier.getGstCertificatePath());
        profile.setPanCardPath(supplier.getPanCardPath());
        profile.setDrugLicensePath(supplier.getDrugLicensePath());
        profile.setIsoCertificatePath(supplier.getIsoCertificatePath());
        profile.setLogoPath(supplier.getLogoPath());
        return profile;
    }

    @Transactional
    public SupplierProfileDto updateSupplier(String email,
                                             SupplierUpdateDto request,
                                             MultipartFile gstCertificate,
                                             MultipartFile panCard,
                                             MultipartFile drugLicense,
                                             MultipartFile isoCertificate,
                                             MultipartFile logo) {
        Supplier supplier = supplierRepository.findByUserEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Supplier profile not found"));

        if (request.getCompanyName() != null) supplier.setCompanyName(request.getCompanyName());
        if (request.getGstNumber() != null) supplier.setGstNumber(request.getGstNumber().toUpperCase());
        if (request.getPanNumber() != null) supplier.setPanNumber(request.getPanNumber().toUpperCase());
        if (request.getDrugLicenseNumber() != null) supplier.setDrugLicenseNumber(request.getDrugLicenseNumber());
        if (request.getIsoCertification() != null) supplier.setIsoCertification(request.getIsoCertification());
        if (request.getSupplierType() != null) supplier.setSupplierType(request.getSupplierType());
        if (request.getBusinessDescription() != null) supplier.setBusinessDescription(request.getBusinessDescription());
        if (request.getAddress() != null) supplier.setAddress(request.getAddress());
        if (request.getCity() != null) supplier.setCity(request.getCity());
        if (request.getState() != null) supplier.setState(request.getState());
        if (request.getCountry() != null) supplier.setCountry(request.getCountry());
        if (request.getPincode() != null) supplier.setPincode(request.getPincode());
        if (request.getProductCategories() != null) supplier.setProductCategories(request.getProductCategories());

        if (gstCertificate != null && !gstCertificate.isEmpty()) {
            supplier.setGstCertificatePath(storageService.storeFile(gstCertificate, "gst"));
        }
        if (panCard != null && !panCard.isEmpty()) {
            supplier.setPanCardPath(storageService.storeFile(panCard, "pan"));
        }
        if (drugLicense != null && !drugLicense.isEmpty()) {
            supplier.setDrugLicensePath(storageService.storeFile(drugLicense, "drug-license"));
        }
        if (isoCertificate != null && !isoCertificate.isEmpty()) {
            supplier.setIsoCertificatePath(storageService.storeFile(isoCertificate, "iso"));
        }
        if (logo != null && !logo.isEmpty()) {
            supplier.setLogoPath(storageService.storeFile(logo, "logo"));
        }

        Supplier saved = supplierRepository.save(supplier);
        return getSupplierProfile(saved.getUser().getEmail());
    }

    public SupplierStatusDto getSupplierStatus(String email) {
        Supplier supplier = supplierRepository.findByUserEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Supplier profile not found"));
        return new SupplierStatusDto(supplier.getVerificationStatus(), supplier.getUser().getStatus());
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim();
    }

    private String normalizeToNull(String value) {
        String normalized = normalize(value);
        return normalized.isBlank() ? null : normalized;
    }
}
