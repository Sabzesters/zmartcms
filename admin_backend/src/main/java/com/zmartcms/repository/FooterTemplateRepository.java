package com.zmartcms.repository;

import com.zmartcms.entity.FooterTemplate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FooterTemplateRepository extends JpaRepository<FooterTemplate, Long> {
}
