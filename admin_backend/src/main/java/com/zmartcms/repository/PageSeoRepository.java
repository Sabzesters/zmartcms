package com.zmartcms.repository;

import com.zmartcms.entity.PageSeo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PageSeoRepository extends JpaRepository<PageSeo, Long> {
    Optional<PageSeo> findByPageId(Long pageId);
}
