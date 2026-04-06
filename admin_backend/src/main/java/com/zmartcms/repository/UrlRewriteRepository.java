package com.zmartcms.repository;

import com.zmartcms.entity.UrlRewrite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UrlRewriteRepository extends JpaRepository<UrlRewrite, Long> {
}
