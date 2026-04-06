package com.zmartcms.controller;

import com.zmartcms.entity.Event;
import com.zmartcms.repository.EventRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/events")
public class EventController extends GenericCrudController<Event, EventRepository> {
    public EventController(EventRepository repository) {
        super(repository);
    }
}
