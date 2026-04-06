package com.zmartcms.repository;

import com.zmartcms.entity.PortfolioClient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PortfolioClientRepository extends JpaRepository<PortfolioClient, Long> {
}
