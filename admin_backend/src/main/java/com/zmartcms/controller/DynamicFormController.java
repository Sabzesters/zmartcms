package com.zmartcms.controller;

import com.zmartcms.entity.DynamicForm;
import com.zmartcms.repository.DynamicFormRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dynamic-forms")
public class DynamicFormController extends GenericCrudController<DynamicForm, DynamicFormRepository> {
    public DynamicFormController(DynamicFormRepository repository) {
        super(repository);
    }
}
