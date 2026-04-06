package com.zmartcms.repository;

import com.zmartcms.entity.CertificationRequirement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CertificationRequirementRepository extends JpaRepository<CertificationRequirement, Long> {
}
