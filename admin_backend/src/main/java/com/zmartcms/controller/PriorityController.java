package com.zmartcms.controller;

import com.zmartcms.entity.Priority;
import com.zmartcms.repository.PriorityRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/priorities")
public class PriorityController extends GenericCrudController<Priority, PriorityRepository> {
    public PriorityController(PriorityRepository repository) {
        super(repository);
    }
}
