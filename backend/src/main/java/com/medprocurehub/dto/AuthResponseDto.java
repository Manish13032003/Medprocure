package com.medprocurehub.dto;

import com.medprocurehub.entity.Role;
import com.medprocurehub.entity.SupplierVerificationStatus;
import com.medprocurehub.entity.UserStatus;

public class AuthResponseDto {

    private String accessToken;
    private String tokenType = "Bearer";
    private Long userId;
    private String fullName;
    private String email;
    private Role role;
    private SupplierVerificationStatus verificationStatus;
    private UserStatus status;

    public AuthResponseDto(String accessToken, Long userId, String fullName, String email, Role role,
                           SupplierVerificationStatus verificationStatus, UserStatus status) {
        this.accessToken = accessToken;
        this.userId = userId;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.verificationStatus = verificationStatus;
        this.status = status;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public void setAccessToken(String accessToken) {
        this.accessToken = accessToken;
    }

    public String getTokenType() {
        return tokenType;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public Role getRole() {
        return role;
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
