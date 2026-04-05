package com.example.crm.service;

import com.example.crm.dto.CustomerRequest;
import com.example.crm.dto.CustomerResponse;
import com.example.crm.entity.Customer;
import com.example.crm.entity.Industry;
import com.example.crm.exception.ResourceNotFoundException;
import com.example.crm.repository.CustomerRepository;
import com.example.crm.repository.IndustryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 顧客サービス
 */
@Service
@Transactional(readOnly = true)
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final IndustryRepository industryRepository;

    public CustomerService(CustomerRepository customerRepository, IndustryRepository industryRepository) {
        this.customerRepository = customerRepository;
        this.industryRepository = industryRepository;
    }

    public List<CustomerResponse> findAll() {
        return customerRepository.findAll().stream()
                .map(CustomerResponse::fromEntity)
                .toList();
    }

    public CustomerResponse findById(Long id) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("顧客が見つかりません（ID: " + id + "）"));
        return CustomerResponse.fromEntity(customer);
    }

    @Transactional
    public CustomerResponse create(CustomerRequest request) {
        Customer customer = new Customer();
        applyRequest(customer, request);
        return CustomerResponse.fromEntity(customerRepository.save(customer));
    }

    @Transactional
    public CustomerResponse update(Long id, CustomerRequest request) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("顧客が見つかりません（ID: " + id + "）"));
        applyRequest(customer, request);
        return CustomerResponse.fromEntity(customerRepository.save(customer));
    }

    @Transactional
    public void delete(Long id) {
        if (!customerRepository.existsById(id)) {
            throw new ResourceNotFoundException("顧客が見つかりません（ID: " + id + "）");
        }
        customerRepository.deleteById(id);
    }

    private void applyRequest(Customer customer, CustomerRequest request) {
        customer.setCompanyName(request.getCompanyName());
        customer.setContactName(request.getContactName());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setAddress(request.getAddress());

        if (request.getIndustryId() != null) {
            Industry industry = industryRepository.findById(request.getIndustryId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "業種が見つかりません（ID: " + request.getIndustryId() + "）"));
            customer.setIndustry(industry);
        } else {
            customer.setIndustry(null);
        }
    }
}
