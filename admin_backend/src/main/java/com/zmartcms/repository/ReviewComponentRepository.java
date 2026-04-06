package com.zmartcms.repository;

import com.zmartcms.entity.ReviewComponent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReviewComponentRepository extends JpaRepository<ReviewComponent, Long> {
}
