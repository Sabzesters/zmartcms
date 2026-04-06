package com.zmartcms.controller;

import com.zmartcms.entity.Testimonial;
import com.zmartcms.repository.TestimonialRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/testimonials")
public class TestimonialController extends GenericCrudController<Testimonial, TestimonialRepository> {
    public TestimonialController(TestimonialRepository repository) {
        super(repository);
    }
}
