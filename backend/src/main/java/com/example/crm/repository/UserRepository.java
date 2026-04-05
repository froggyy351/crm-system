package com.example.crm.repository;

import com.example.crm.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * ユーザーリポジトリ
 */
public interface UserRepository extends JpaRepository<User, Long> {

    /** ユーザー名で検索 */
    Optional<User> findByUsername(String username);
}
