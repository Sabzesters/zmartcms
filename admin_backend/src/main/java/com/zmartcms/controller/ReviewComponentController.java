package com.zmartcms.controller;

import com.zmartcms.entity.ReviewComponent;
import com.zmartcms.repository.ReviewComponentRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviews")
public class ReviewComponentController extends GenericCrudController<ReviewComponent, ReviewComponentRepository> {
    public ReviewComponentController(ReviewComponentRepository repository) {
        super(repository);
    }
}
