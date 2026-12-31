package com.medstore.medicalstore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "enterprice_type")
public class EnterpriseType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "enterprise_type_id")
    private Integer enterpriseTypeId;

    @Column(name = "enterprice_type")
    private String enterpriceType;

    @Column(name = "is_active")
    private Boolean isActive;

    public Integer getEnterpriseTypeId() { return enterpriseTypeId; }
    public void setEnterpriseTypeId(Integer enterpriseTypeId) { this.enterpriseTypeId = enterpriseTypeId; }
    public String getEnterpriceType() { return enterpriceType; }
    public void setEnterpriceType(String enterpriceType) { this.enterpriceType = enterpriceType; }
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
}
