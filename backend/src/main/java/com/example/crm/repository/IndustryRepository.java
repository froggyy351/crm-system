package com.example.crm.repository;

import com.example.crm.entity.Industry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * 業種マスタリポジトリ
 */
public interface IndustryRepository extends JpaRepository<Industry, Long> {

    /** 並び順でソートして全件取得 */
    List<Industry> findAllByOrderBySortOrderAsc();

    /** 指定業種に紐づく顧客が存在するか確認 */
    boolean existsByName(String name);
}
