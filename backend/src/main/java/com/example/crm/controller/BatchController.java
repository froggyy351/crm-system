package com.example.crm.controller;

import org.springframework.batch.core.Job;
import org.springframework.batch.core.JobParameters;
import org.springframework.batch.core.JobParametersBuilder;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * バッチ実行コントローラ
 */
@RestController
@RequestMapping("/api/batch")
public class BatchController {

    private final JobLauncher jobLauncher;
    private final Job customerCsvExportJob;

    public BatchController(JobLauncher jobLauncher, Job customerCsvExportJob) {
        this.jobLauncher = jobLauncher;
        this.customerCsvExportJob = customerCsvExportJob;
    }

    @PostMapping("/export-csv")
    public ResponseEntity<Map<String, String>> exportCsv() {
        try {
            JobParameters params = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .toJobParameters();
            jobLauncher.run(customerCsvExportJob, params);
            return ResponseEntity.ok(Map.of("message", "CSVエクスポートが完了しました"));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("message", "CSVエクスポートでエラーが発生しました: " + e.getMessage()));
        }
    }
}
