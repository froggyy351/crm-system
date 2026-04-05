package com.example.crm.dto;

import com.example.crm.entity.Customer;
import java.time.LocalDateTime;

/**
 * 顧客レスポンスDTO
 */
public class CustomerResponse {

    private Long id;
    private String companyName;
    private String contactName;
    private String email;
    private String phone;
    private String address;
    private Long industryId;
    private String industryName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    /** エンティティからDTOへ変換 */
    public static CustomerResponse fromEntity(Customer customer) {
        CustomerResponse dto = new CustomerResponse();
        dto.id = customer.getId();
        dto.companyName = customer.getCompanyName();
        dto.contactName = customer.getContactName();
        dto.email = customer.getEmail();
        dto.phone = customer.getPhone();
        dto.address = customer.getAddress();
        if (customer.getIndustry() != null) {
            dto.industryId = customer.getIndustry().getId();
            dto.industryName = customer.getIndustry().getName();
        }
        dto.createdAt = customer.getCreatedAt();
        dto.updatedAt = customer.getUpdatedAt();
        return dto;
    }

    public Long getId() { return id; }
    public String getCompanyName() { return companyName; }
    public String getContactName() { return contactName; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getAddress() { return address; }
    public Long getIndustryId() { return industryId; }
    public String getIndustryName() { return industryName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
