package com.zmartcms.controller;

import com.zmartcms.entity.JobCategory;
import com.zmartcms.repository.JobCategoryRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/job-categories")
public class JobCategoryController extends GenericCrudController<JobCategory, JobCategoryRepository> {
    public JobCategoryController(JobCategoryRepository repository) {
        super(repository);
    }
}
