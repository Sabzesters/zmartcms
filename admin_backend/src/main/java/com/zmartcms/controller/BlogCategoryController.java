package com.zmartcms.controller;

import com.zmartcms.entity.BlogCategory;
import com.zmartcms.repository.BlogCategoryRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/blog-categories")
public class BlogCategoryController extends GenericCrudController<BlogCategory, BlogCategoryRepository> {
    public BlogCategoryController(BlogCategoryRepository repository) {
        super(repository);
    }
}
