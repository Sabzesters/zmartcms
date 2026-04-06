package com.zmartcms.controller;

import com.zmartcms.entity.DegreeRequirement;
import com.zmartcms.repository.DegreeRequirementRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/degree-requirements")
public class DegreeRequirementController extends GenericCrudController<DegreeRequirement, DegreeRequirementRepository> {
    public DegreeRequirementController(DegreeRequirementRepository repository) {
        super(repository);
    }
}
