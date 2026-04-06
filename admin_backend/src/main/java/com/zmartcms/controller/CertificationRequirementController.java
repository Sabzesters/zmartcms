package com.zmartcms.controller;

import com.zmartcms.entity.CertificationRequirement;
import com.zmartcms.repository.CertificationRequirementRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/certification-requirements")
public class CertificationRequirementController extends GenericCrudController<CertificationRequirement, CertificationRequirementRepository> {
    public CertificationRequirementController(CertificationRequirementRepository repository) {
        super(repository);
    }
}
