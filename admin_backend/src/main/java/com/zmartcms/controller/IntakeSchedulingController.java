package com.zmartcms.controller;

import com.zmartcms.entity.IntakeScheduling;
import com.zmartcms.repository.IntakeSchedulingRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/intake-scheduling")
public class IntakeSchedulingController extends GenericCrudController<IntakeScheduling, IntakeSchedulingRepository> {
    public IntakeSchedulingController(IntakeSchedulingRepository repository) {
        super(repository);
    }
}
