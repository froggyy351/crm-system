package com.example.crm.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * 業種マスタ登録・更新リクエストDTO
 */
public class IndustryRequest {

    @NotBlank(message = "業種名は必須です")
    @Size(max = 100, message = "業種名は100文字以内で入力してください")
    private String name;

    private Integer sortOrder = 0;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Integer getSortOrder() { return sortOrder; }
    public void setSortOrder(Integer sortOrder) { this.sortOrder = sortOrder; }
}
