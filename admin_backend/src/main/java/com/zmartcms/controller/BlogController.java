package com.zmartcms.controller;

import com.zmartcms.entity.Blog;
import com.zmartcms.repository.BlogRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/blogs")
public class BlogController extends GenericCrudController<Blog, BlogRepository> {
    public BlogController(BlogRepository repository) {
        super(repository);
    }
}
