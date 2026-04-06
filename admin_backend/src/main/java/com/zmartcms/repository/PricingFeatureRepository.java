package com.zmartcms.repository;

import com.zmartcms.entity.PricingFeature;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PricingFeatureRepository extends JpaRepository<PricingFeature, Long> {
    List<PricingFeature> findBySubGroupId(Long subGroupId);
}
