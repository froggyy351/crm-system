package com.example.crm.batch;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.JobParameters;
import org.springframework.batch.core.JobParametersBuilder;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * CSVエクスポートの定期実行スケジューラー
 * 毎日0時に顧客データのCSVエクスポートを実行する
 */
@Component
public class CsvExportScheduler {

    private static final Logger log = LoggerFactory.getLogger(CsvExportScheduler.class);

    private final JobLauncher jobLauncher;
    private final Job customerCsvExportJob;

    public CsvExportScheduler(JobLauncher jobLauncher, Job customerCsvExportJob) {
        this.jobLauncher = jobLauncher;
        this.customerCsvExportJob = customerCsvExportJob;
    }

    /** 毎日0時にCSVエクスポートを実行 */
    @Scheduled(cron = "0 0 0 * * *")
    public void executeExport() {
        try {
            log.info("CSVエクスポート定期実行を開始します");
            JobParameters params = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .toJobParameters();
            jobLauncher.run(customerCsvExportJob, params);
            log.info("CSVエクスポート定期実行が完了しました");
        } catch (Exception e) {
            log.error("CSVエクスポート定期実行でエラーが発生しました", e);
        }
    }
}
