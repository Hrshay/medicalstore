package com.medstore.medicalstore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;

@Entity
@Table(name = "companies")
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "company_id")
    private Integer companyId;

    @Column(name = "company_name")
    private String companyName;

    @Column(name = "company_tradename")
    private String companyTradename;

    @Column(name = "company_owner")
    private String companyOwner;

    @Column(name = "authorized_signatory_name")
    private String authorizedSignatoryName;

    @Column(name = "contact_number")
    private String contactNumber;

    @Column(name = "alternate_contact")
    private String alternateContact;

    @Column(name = "owner_contact")
    private String ownerContact;

    @Column(name = "owner_alternate_contact")
    private String ownerAlternateContact;

    @Column(name = "email_id")
    private String emailId;

    @Column(name = "website")
    private String website;

    @Column(name = "gstin")
    private String gstin;

    @Column(name = "pan_number")
    private String panNumber;

    @Column(name = "company_cin")
    private String companyCin;

    @Column(name = "udyam_registration_no")
    private String udyamRegistrationNo;

    @Column(name = "manufacturing_license_no")
    private String manufacturingLicenseNo;

    @Column(name = "drug_license_expiry_date")
    private LocalDate drugLicenseExpiryDate;

    @Column(name = "company_start_date")
    private LocalDate companyStartDate;

    @Column(name = "company_end_date")
    private LocalDate companyEndDate;

    @Column(name = "enterprise_type_id")
    private Integer enterpriseTypeId;

    public Integer getCompanyId() { return companyId; }
    public void setCompanyId(Integer companyId) { this.companyId = companyId; }
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    public String getCompanyTradename() { return companyTradename; }
    public void setCompanyTradename(String companyTradename) { this.companyTradename = companyTradename; }
    public String getCompanyOwner() { return companyOwner; }
    public void setCompanyOwner(String companyOwner) { this.companyOwner = companyOwner; }
    public String getAuthorizedSignatoryName() { return authorizedSignatoryName; }
    public void setAuthorizedSignatoryName(String authorizedSignatoryName) { this.authorizedSignatoryName = authorizedSignatoryName; }
    public String getContactNumber() { return contactNumber; }
    public void setContactNumber(String contactNumber) { this.contactNumber = contactNumber; }
    public String getAlternateContact() { return alternateContact; }
    public void setAlternateContact(String alternateContact) { this.alternateContact = alternateContact; }
    public String getOwnerContact() { return ownerContact; }
    public void setOwnerContact(String ownerContact) { this.ownerContact = ownerContact; }
    public String getOwnerAlternateContact() { return ownerAlternateContact; }
    public void setOwnerAlternateContact(String ownerAlternateContact) { this.ownerAlternateContact = ownerAlternateContact; }
    public String getEmailId() { return emailId; }
    public void setEmailId(String emailId) { this.emailId = emailId; }
    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }
    public String getGstin() { return gstin; }
    public void setGstin(String gstin) { this.gstin = gstin; }
    public String getPanNumber() { return panNumber; }
    public void setPanNumber(String panNumber) { this.panNumber = panNumber; }
    public String getCompanyCin() { return companyCin; }
    public void setCompanyCin(String companyCin) { this.companyCin = companyCin; }
    public String getUdyamRegistrationNo() { return udyamRegistrationNo; }
    public void setUdyamRegistrationNo(String udyamRegistrationNo) { this.udyamRegistrationNo = udyamRegistrationNo; }
    public String getManufacturingLicenseNo() { return manufacturingLicenseNo; }
    public void setManufacturingLicenseNo(String manufacturingLicenseNo) { this.manufacturingLicenseNo = manufacturingLicenseNo; }
    public LocalDate getDrugLicenseExpiryDate() { return drugLicenseExpiryDate; }
    public void setDrugLicenseExpiryDate(LocalDate drugLicenseExpiryDate) { this.drugLicenseExpiryDate = drugLicenseExpiryDate; }
    public LocalDate getCompanyStartDate() { return companyStartDate; }
    public void setCompanyStartDate(LocalDate companyStartDate) { this.companyStartDate = companyStartDate; }
    public LocalDate getCompanyEndDate() { return companyEndDate; }
    public void setCompanyEndDate(LocalDate companyEndDate) { this.companyEndDate = companyEndDate; }
    public Integer getEnterpriseTypeId() { return enterpriseTypeId; }
    public void setEnterpriseTypeId(Integer enterpriseTypeId) { this.enterpriseTypeId = enterpriseTypeId; }
}
