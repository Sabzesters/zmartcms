package com.zmartcms.controller;

import com.zmartcms.entity.EmploymentType;
import com.zmartcms.repository.EmploymentTypeRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/employment-types")
public class EmploymentTypeController extends GenericCrudController<EmploymentType, EmploymentTypeRepository> {
    public EmploymentTypeController(EmploymentTypeRepository repository) {
        super(repository);
    }
}
