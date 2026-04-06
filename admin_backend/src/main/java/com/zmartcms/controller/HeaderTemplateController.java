package com.zmartcms.controller;

import com.zmartcms.entity.HeaderTemplate;
import com.zmartcms.repository.HeaderTemplateRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/header-templates")
public class HeaderTemplateController extends GenericCrudController<HeaderTemplate, HeaderTemplateRepository> {
    public HeaderTemplateController(HeaderTemplateRepository repository) {
        super(repository);
    }
}
