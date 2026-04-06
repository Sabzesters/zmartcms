package com.zmartcms.repository;

import com.zmartcms.entity.DynamicForm;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DynamicFormRepository extends JpaRepository<DynamicForm, Long> {
}
