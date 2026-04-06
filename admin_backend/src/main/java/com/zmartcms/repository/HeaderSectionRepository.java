package com.zmartcms.repository;

import com.zmartcms.entity.HeaderSection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HeaderSectionRepository extends JpaRepository<HeaderSection, Long> {
    List<HeaderSection> findByHeaderTemplateId(Long templateId);
}
