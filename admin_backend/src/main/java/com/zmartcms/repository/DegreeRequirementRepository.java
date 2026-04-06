package com.zmartcms.repository;

import com.zmartcms.entity.DegreeRequirement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DegreeRequirementRepository extends JpaRepository<DegreeRequirement, Long> {
}
