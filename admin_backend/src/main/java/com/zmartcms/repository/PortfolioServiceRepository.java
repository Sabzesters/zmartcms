package com.zmartcms.repository;

import com.zmartcms.entity.PortfolioService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PortfolioServiceRepository extends JpaRepository<PortfolioService, Long> {
}
