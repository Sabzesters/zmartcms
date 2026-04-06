package com.zmartcms.repository;

import com.zmartcms.entity.IntakeScheduling;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IntakeSchedulingRepository extends JpaRepository<IntakeScheduling, Long> {
}
