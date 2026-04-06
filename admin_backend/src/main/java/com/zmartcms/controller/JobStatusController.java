package com.zmartcms.controller;

import com.zmartcms.entity.JobStatus;
import com.zmartcms.repository.JobStatusRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/job-statuses")
public class JobStatusController extends GenericCrudController<JobStatus, JobStatusRepository> {
    public JobStatusController(JobStatusRepository repository) {
        super(repository);
    }
}
