package com.zmartcms.controller;

import com.zmartcms.entity.Newsletter;
import com.zmartcms.repository.NewsletterRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/newsletters")
public class NewsletterController extends GenericCrudController<Newsletter, NewsletterRepository> {
    public NewsletterController(NewsletterRepository repository) {
        super(repository);
    }
}
