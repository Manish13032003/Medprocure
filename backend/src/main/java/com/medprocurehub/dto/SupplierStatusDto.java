package com.medprocurehub.dto;

import com.medprocurehub.entity.SupplierVerificationStatus;
import com.medprocurehub.entity.UserStatus;

public class SupplierStatusDto {

    private SupplierVerificationStatus verificationStatus;
    private UserStatus status;

    public SupplierStatusDto() {
    }

    public SupplierStatusDto(SupplierVerificationStatus verificationStatus, UserStatus status) {
        this.verificationStatus = verificationStatus;
        this.status = status;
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
}
