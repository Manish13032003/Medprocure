package com.medprocurehub.dto;

import com.medprocurehub.entity.SupplierVerificationStatus;
import com.medprocurehub.entity.UserStatus;

public class SupplierProfileDto {

    private Long supplierId;
    private Long userId;
    private String fullName;
    private String email;
    private String companyName;
    private String gstNumber;
    private String panNumber;
    private String drugLicenseNumber;
    private String isoCertification;
    private String supplierType;
    private String businessDescription;
    private String address;
    private String city;
    private String state;
    private String country;
    private String pincode;
    private String productCategories;
    private SupplierVerificationStatus verificationStatus;
    private UserStatus status;
    private String gstCertificatePath;
    private String panCardPath;
    private String drugLicensePath;
    private String isoCertificatePath;
    private String logoPath;

    public SupplierProfileDto() {
    }

    public Long getSupplierId() {
        return supplierId;
    }

    public void setSupplierId(Long supplierId) {
        this.supplierId = supplierId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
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

    public SupplierVerificationStatus getVerificationStatus() {
        return verificationStatus;
    }

    public void setVerificationStatus(SupplierVerificationStatus verificationStatus) {
        this.verificationStatus = verificationStatus;
    }

    public UserStatus getStatus() {
        return status;
    }

    public void setStatus(UserStatus status) {
        this.status = status;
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
}
