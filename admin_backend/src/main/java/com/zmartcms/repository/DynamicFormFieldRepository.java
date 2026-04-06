package com.zmartcms.repository;

import com.zmartcms.entity.DynamicFormField;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DynamicFormFieldRepository extends JpaRepository<DynamicFormField, Long> {
    List<DynamicFormField> findByDynamicFormId(Long formId);
}
