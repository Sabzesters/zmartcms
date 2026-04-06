package com.zmartcms.repository;

import com.zmartcms.entity.PricingSubGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PricingSubGroupRepository extends JpaRepository<PricingSubGroup, Long> {
}
