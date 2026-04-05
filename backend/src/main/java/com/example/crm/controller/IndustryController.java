package com.example.crm.controller;

import com.example.crm.dto.IndustryRequest;
import com.example.crm.dto.IndustryResponse;
import com.example.crm.service.IndustryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 業種マスタコントローラ
 */
@RestController
@RequestMapping("/api/industries")
public class IndustryController {

    private final IndustryService industryService;

    public IndustryController(IndustryService industryService) {
        this.industryService = industryService;
    }

    @GetMapping
    public ResponseEntity<List<IndustryResponse>> findAll() {
        return ResponseEntity.ok(industryService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<IndustryResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(industryService.findById(id));
    }

    @PostMapping
    public ResponseEntity<IndustryResponse> create(@Valid @RequestBody IndustryRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(industryService.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<IndustryResponse> update(@PathVariable Long id,
                                                   @Valid @RequestBody IndustryRequest request) {
        return ResponseEntity.ok(industryService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        industryService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
