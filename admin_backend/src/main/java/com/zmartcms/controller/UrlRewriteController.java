package com.zmartcms.controller;

import com.zmartcms.entity.UrlRewrite;
import com.zmartcms.repository.UrlRewriteRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/url-rewrites")
public class UrlRewriteController extends GenericCrudController<UrlRewrite, UrlRewriteRepository> {
    public UrlRewriteController(UrlRewriteRepository repository) {
        super(repository);
    }
}
