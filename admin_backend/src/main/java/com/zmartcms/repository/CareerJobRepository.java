package com.zmartcms.repository;

import com.zmartcms.entity.CareerJob;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CareerJobRepository extends JpaRepository<CareerJob, Long> {
}
