package com.zmartcms.repository;

import com.zmartcms.entity.HeaderTemplate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HeaderTemplateRepository extends JpaRepository<HeaderTemplate, Long> {
}
