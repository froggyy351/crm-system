package com.example.crm.service;

import com.example.crm.dto.IndustryRequest;
import com.example.crm.dto.IndustryResponse;
import com.example.crm.entity.Industry;
import com.example.crm.exception.BusinessException;
import com.example.crm.exception.ResourceNotFoundException;
import com.example.crm.repository.CustomerRepository;
import com.example.crm.repository.IndustryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 業種マスタサービス
 */
@Service
@Transactional(readOnly = true)
public class IndustryService {

    private final IndustryRepository industryRepository;
    private final CustomerRepository customerRepository;

    public IndustryService(IndustryRepository industryRepository, CustomerRepository customerRepository) {
        this.industryRepository = industryRepository;
        this.customerRepository = customerRepository;
    }

    public List<IndustryResponse> findAll() {
        return industryRepository.findAllByOrderBySortOrderAsc().stream()
                .map(IndustryResponse::fromEntity)
                .toList();
    }

    public IndustryResponse findById(Long id) {
        Industry industry = industryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("業種が見つかりません（ID: " + id + "）"));
        return IndustryResponse.fromEntity(industry);
    }

    @Transactional
    public IndustryResponse create(IndustryRequest request) {
        Industry industry = new Industry();
        industry.setName(request.getName());
        industry.setSortOrder(request.getSortOrder());
        return IndustryResponse.fromEntity(industryRepository.save(industry));
    }

    @Transactional
    public IndustryResponse update(Long id, IndustryRequest request) {
        Industry industry = industryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("業種が見つかりません（ID: " + id + "）"));
        industry.setName(request.getName());
        industry.setSortOrder(request.getSortOrder());
        return IndustryResponse.fromEntity(industryRepository.save(industry));
    }

    @Transactional
    public void delete(Long id) {
        if (!industryRepository.existsById(id)) {
            throw new ResourceNotFoundException("業種が見つかりません（ID: " + id + "）");
        }
        if (customerRepository.existsByIndustryId(id)) {
            throw new BusinessException("この業種に紐づく顧客が存在するため削除できません");
        }
        industryRepository.deleteById(id);
    }
}
