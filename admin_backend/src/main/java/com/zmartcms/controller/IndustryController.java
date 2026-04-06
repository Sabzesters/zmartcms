package com.zmartcms.controller;

import com.zmartcms.entity.Industry;
import com.zmartcms.repository.IndustryRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/industries")
public class IndustryController extends GenericCrudController<Industry, IndustryRepository> {
    public IndustryController(IndustryRepository repository) {
        super(repository);
    }
}
