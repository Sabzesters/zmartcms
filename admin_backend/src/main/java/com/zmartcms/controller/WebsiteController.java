package com.zmartcms.controller;

import com.zmartcms.entity.Website;
import com.zmartcms.repository.WebsiteRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/websites")
public class WebsiteController extends GenericCrudController<Website, WebsiteRepository> {
    public WebsiteController(WebsiteRepository repository) {
        super(repository);
    }
}
