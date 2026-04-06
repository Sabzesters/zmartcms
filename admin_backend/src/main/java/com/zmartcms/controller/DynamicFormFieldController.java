package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.entity.DynamicFormField;
import com.zmartcms.repository.DynamicFormFieldRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dynamic-form-fields")
public class DynamicFormFieldController extends GenericCrudController<DynamicFormField, DynamicFormFieldRepository> {

    public DynamicFormFieldController(DynamicFormFieldRepository repository) {
        super(repository);
    }

    @GetMapping("/by-form/{formId}")
    public ResponseEntity<ApiResponse<List<DynamicFormField>>> getByForm(@PathVariable Long formId) {
        List<DynamicFormField> fields = repository.findByDynamicFormId(formId);
        return ResponseEntity.ok(ApiResponse.success(fields));
    }
}
