package com.zmartcms.repository;

import com.zmartcms.entity.PortfolioCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PortfolioCategoryRepository extends JpaRepository<PortfolioCategory, Long> {
}
