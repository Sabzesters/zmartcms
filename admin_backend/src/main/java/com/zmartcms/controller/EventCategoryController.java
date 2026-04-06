package com.zmartcms.controller;

import com.zmartcms.entity.EventCategory;
import com.zmartcms.repository.EventCategoryRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/event-categories")
public class EventCategoryController extends GenericCrudController<EventCategory, EventCategoryRepository> {
    public EventCategoryController(EventCategoryRepository repository) {
        super(repository);
    }
}
