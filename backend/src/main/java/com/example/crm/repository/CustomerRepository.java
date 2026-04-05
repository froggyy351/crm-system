package com.example.crm.repository;

import com.example.crm.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * 顧客リポジトリ
 */
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    /** 指定業種IDに紐づく顧客が存在するか確認 */
    boolean existsByIndustryId(Long industryId);
}
