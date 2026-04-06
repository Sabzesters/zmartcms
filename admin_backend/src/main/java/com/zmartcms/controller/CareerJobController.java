package com.zmartcms.controller;

import com.zmartcms.entity.CareerJob;
import com.zmartcms.repository.CareerJobRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/career-jobs")
public class CareerJobController extends GenericCrudController<CareerJob, CareerJobRepository> {
    public CareerJobController(CareerJobRepository repository) {
        super(repository);
    }
}
