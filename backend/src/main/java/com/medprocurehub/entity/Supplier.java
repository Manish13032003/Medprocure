package com.medprocurehub.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;

@Entity
@Table(name = "suppliers")
public class Supplier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    @JsonIgnore
    private User user;

    @Column(nullable = false)
    private String companyName;

    @Column(nullable = false, unique = true)
    private String gstNumber;

    @Column(nullable = false, unique = true)
    private String panNumber;

    @Column(nullable = false)
    private String drugLicenseNumber;

    private String isoCertification;
    private String supplierType;

    @Column(columnDefinition = "TEXT")
    private String businessDescription;

    @Column(columnDefinition = "TEXT")
    private String address;

    private String city;
    private String state;
    private String country;
    private String pincode;
    private String productCategories;

    private String gstCertificatePath;
    private String panCardPath;
    private String drugLicensePath;
    private String isoCertificatePath;
    private String logoPath;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SupplierVerificationStatus verificationStatus;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    public Supplier() {
    }

    public Supplier(User user, String companyName, String gstNumber, String panNumber, String drugLicenseNumber,
                    String isoCertification, String supplierType, String businessDescription, String address,
                    String city, String state, String country, String pincode, String productCategories,
                    SupplierVerificationStatus verificationStatus) {
        this.user = user;
        this.companyName = companyName;
        this.gstNumber = gstNumber;
        this.panNumber = panNumber;
        this.drugLicenseNumber = drugLicenseNumber;
        this.isoCertification = isoCertification;
        this.supplierType = supplierType;
        this.businessDescription = businessDescription;
        this.address = address;
        this.city = city;
        this.state = state;
        this.country = country;
        this.pincode = pincode;
        this.productCategories = productCategories;
        this.verificationStatus = verificationStatus;
    }

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Long getUserId() {
        return user != null ? user.getId() : null;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getGstNumber() {
        return gstNumber;
    }

    public void setGstNumber(String gstNumber) {
        this.gstNumber = gstNumber;
    }

    public String getPanNumber() {
        return panNumber;
    }

    public void setPanNumber(String panNumber) {
        this.panNumber = panNumber;
    }

    public String getDrugLicenseNumber() {
        return drugLicenseNumber;
    }

    public void setDrugLicenseNumber(String drugLicenseNumber) {
        this.drugLicenseNumber = drugLicenseNumber;
    }

    public String getIsoCertification() {
        return isoCertification;
    }

    public void setIsoCertification(String isoCertification) {
        this.isoCertification = isoCertification;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public String getBusinessDescription() {
        return businessDescription;
    }

    public void setBusinessDescription(String businessDescription) {
        this.businessDescription = businessDescription;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getPincode() {
        return pincode;
    }

    public void setPincode(String pincode) {
        this.pincode = pincode;
    }

    public String getProductCategories() {
        return productCategories;
    }

    public void setProductCategories(String productCategories) {
        this.productCategories = productCategories;
    }

    public String getGstCertificatePath() {
        return gstCertificatePath;
    }

    public void setGstCertificatePath(String gstCertificatePath) {
        this.gstCertificatePath = gstCertificatePath;
    }

    public String getPanCardPath() {
        return panCardPath;
    }

    public void setPanCardPath(String panCardPath) {
        this.panCardPath = panCardPath;
    }

    public String getDrugLicensePath() {
        return drugLicensePath;
    }

    public void setDrugLicensePath(String drugLicensePath) {
        this.drugLicensePath = drugLicensePath;
    }

    public String getIsoCertificatePath() {
        return isoCertificatePath;
    }

    public void setIsoCertificatePath(String isoCertificatePath) {
        this.isoCertificatePath = isoCertificatePath;
    }

    public String getLogoPath() {
        return logoPath;
    }

    public void setLogoPath(String logoPath) {
        this.logoPath = logoPath;
    }

    public SupplierVerificationStatus getVerificationStatus() {
        return verificationStatus;
    }

    public void setVerificationStatus(SupplierVerificationStatus verificationStatus) {
        this.verificationStatus = verificationStatus;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
