package com.zmartcms.controller;

import com.zmartcms.entity.FooterTemplate;
import com.zmartcms.repository.FooterTemplateRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/footer-templates")
public class FooterTemplateController extends GenericCrudController<FooterTemplate, FooterTemplateRepository> {
    public FooterTemplateController(FooterTemplateRepository repository) {
        super(repository);
    }
}
