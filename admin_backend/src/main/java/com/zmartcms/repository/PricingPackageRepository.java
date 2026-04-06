package com.zmartcms.repository;

import com.zmartcms.entity.PricingPackage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PricingPackageRepository extends JpaRepository<PricingPackage, Long> {
}
