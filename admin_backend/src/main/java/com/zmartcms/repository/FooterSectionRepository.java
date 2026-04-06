package com.zmartcms.repository;

import com.zmartcms.entity.FooterSection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FooterSectionRepository extends JpaRepository<FooterSection, Long> {
    List<FooterSection> findByFooterTemplateId(Long templateId);
}
