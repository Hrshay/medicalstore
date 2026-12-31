package com.medstore.medicalstore;

import java.util.List;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Record pages: enterprise types, companies, company addresses, bank accounts, manufacturers and roles.
// Only logged-in users can reach /api/** (see SecurityConfig).
@RestController
@RequestMapping("/api")
public class RecordsController {

    private final EnterpriseTypeRepository enterpriseTypes;
    private final CompanyRepository companies;
    private final CompanyAddressRepository addresses;
    private final CompanyBankAccountRepository bankAccounts;
    private final ManufacturerMasterRepository manufacturers;
    private final RoleRepository roles;

    public RecordsController(
            EnterpriseTypeRepository enterpriseTypes,
            CompanyRepository companies,
            CompanyAddressRepository addresses,
            CompanyBankAccountRepository bankAccounts,
            ManufacturerMasterRepository manufacturers,
            RoleRepository roles) {
        this.enterpriseTypes = enterpriseTypes;
        this.companies = companies;
        this.addresses = addresses;
        this.bankAccounts = bankAccounts;
        this.manufacturers = manufacturers;
        this.roles = roles;
    }

    @GetMapping("/enterprise-types")
    public List<EnterpriseType> listEnterpriseTypes() { return enterpriseTypes.findAll(); }

    @PostMapping("/enterprise-types")
    public EnterpriseType saveEnterpriseType(@RequestBody EnterpriseType record) { return enterpriseTypes.save(record); }

    @DeleteMapping("/enterprise-types/{id}")
    public void deleteEnterpriseType(@PathVariable Integer id) { enterpriseTypes.deleteById(id); }

    @GetMapping("/companies")
    public List<Company> listCompanys() { return companies.findAll(); }

    @PostMapping("/companies")
    public Company saveCompany(@RequestBody Company record) { return companies.save(record); }

    @DeleteMapping("/companies/{id}")
    public void deleteCompany(@PathVariable Integer id) { companies.deleteById(id); }

    @GetMapping("/company-addresses")
    public List<CompanyAddress> listCompanyAddresss() { return addresses.findAll(); }

    @PostMapping("/company-addresses")
    public CompanyAddress saveCompanyAddress(@RequestBody CompanyAddress record) { return addresses.save(record); }

    @DeleteMapping("/company-addresses/{id}")
    public void deleteCompanyAddress(@PathVariable Long id) { addresses.deleteById(id); }

    @GetMapping("/bank-accounts")
    public List<CompanyBankAccount> listCompanyBankAccounts() { return bankAccounts.findAll(); }

    @PostMapping("/bank-accounts")
    public CompanyBankAccount saveCompanyBankAccount(@RequestBody CompanyBankAccount record) { return bankAccounts.save(record); }

    @DeleteMapping("/bank-accounts/{id}")
    public void deleteCompanyBankAccount(@PathVariable Long id) { bankAccounts.deleteById(id); }

    @GetMapping("/manufacturers")
    public List<ManufacturerMaster> listManufacturerMasters() { return manufacturers.findAll(); }

    @PostMapping("/manufacturers")
    public ManufacturerMaster saveManufacturerMaster(@RequestBody ManufacturerMaster record) { return manufacturers.save(record); }

    @DeleteMapping("/manufacturers/{id}")
    public void deleteManufacturerMaster(@PathVariable Long id) { manufacturers.deleteById(id); }

    @GetMapping("/roles")
    public List<Role> listRoles() { return roles.findAll(); }

    @PostMapping("/roles")
    public Role saveRole(@RequestBody Role record) { return roles.save(record); }

    @DeleteMapping("/roles/{id}")
    public void deleteRole(@PathVariable Integer id) { roles.deleteById(id); }
}
