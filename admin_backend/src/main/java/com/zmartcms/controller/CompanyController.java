package com.zmartcms.controller;

import com.zmartcms.entity.Company;
import com.zmartcms.repository.CompanyRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/companies")
public class CompanyController extends GenericCrudController<Company, CompanyRepository> {
    public CompanyController(CompanyRepository repository) {
        super(repository);
    }
}
