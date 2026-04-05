package com.example.crm.batch;

import com.example.crm.entity.Customer;
import jakarta.persistence.EntityManagerFactory;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.configuration.annotation.StepScope;
import org.springframework.batch.core.job.builder.JobBuilder;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.batch.item.database.JpaPagingItemReader;
import org.springframework.batch.item.database.builder.JpaPagingItemReaderBuilder;
import org.springframework.batch.item.file.FlatFileItemWriter;
import org.springframework.batch.item.file.builder.FlatFileItemWriterBuilder;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.FileSystemResource;
import org.springframework.transaction.PlatformTransactionManager;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/**
 * 顧客CSVエクスポート バッチ設定
 */
@Configuration
public class CustomerCsvExportConfig {

    private final EntityManagerFactory entityManagerFactory;

    @Value("${batch.csv.output-dir}")
    private String outputDir;

    public CustomerCsvExportConfig(EntityManagerFactory entityManagerFactory) {
        this.entityManagerFactory = entityManagerFactory;
    }

    @Bean
    @StepScope
    public JpaPagingItemReader<Customer> customerItemReader() {
        return new JpaPagingItemReaderBuilder<Customer>()
                .name("customerItemReader")
                .entityManagerFactory(entityManagerFactory)
                .queryString("SELECT c FROM Customer c LEFT JOIN FETCH c.industry ORDER BY c.id")
                .pageSize(100)
                .build();
    }

    @Bean
    @StepScope
    public FlatFileItemWriter<Customer> customerCsvWriter() {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        String filePath = outputDir + "/customers_" + timestamp + ".csv";

        return new FlatFileItemWriterBuilder<Customer>()
                .name("customerCsvWriter")
                .resource(new FileSystemResource(filePath))
                .encoding("UTF-8")
                .headerCallback(writer ->
                    writer.write("顧客ID,会社名,担当者名,メールアドレス,電話番号,住所,業種名,登録日時"))
                .lineAggregator(customer -> {
                    String industryName = customer.getIndustry() != null
                            ? customer.getIndustry().getName() : "";
                    return String.join(",",
                            String.valueOf(customer.getId()),
                            escapeCsv(customer.getCompanyName()),
                            escapeCsv(customer.getContactName()),
                            escapeCsv(customer.getEmail()),
                            escapeCsv(customer.getPhone()),
                            escapeCsv(customer.getAddress()),
                            escapeCsv(industryName),
                            customer.getCreatedAt() != null
                                    ? customer.getCreatedAt().toString() : "");
                })
                .build();
    }

    @Bean
    public Step customerCsvExportStep(JobRepository jobRepository,
                                       PlatformTransactionManager transactionManager) {
        return new StepBuilder("customerCsvExportStep", jobRepository)
                .<Customer, Customer>chunk(100, transactionManager)
                .reader(customerItemReader())
                .writer(customerCsvWriter())
                .build();
    }

    @Bean
    public Job customerCsvExportJob(JobRepository jobRepository,
                                     Step customerCsvExportStep) {
        return new JobBuilder("customerCsvExportJob", jobRepository)
                .start(customerCsvExportStep)
                .build();
    }

    private String escapeCsv(String value) {
        if (value == null) return "";
        if (value.contains(",") || value.contains("\"") || value.contains("\n")) {
            return "\"" + value.replace("\"", "\"\"") + "\"";
        }
        return value;
    }
}
