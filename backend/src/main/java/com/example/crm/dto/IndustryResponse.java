package com.example.crm.dto;

import com.example.crm.entity.Industry;

/**
 * 業種マスタレスポンスDTO
 */
public class IndustryResponse {

    private Long id;
    private String name;
    private Integer sortOrder;

    /** エンティティからDTOへ変換 */
    public static IndustryResponse fromEntity(Industry industry) {
        IndustryResponse dto = new IndustryResponse();
        dto.id = industry.getId();
        dto.name = industry.getName();
        dto.sortOrder = industry.getSortOrder();
        return dto;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public Integer getSortOrder() { return sortOrder; }
}
