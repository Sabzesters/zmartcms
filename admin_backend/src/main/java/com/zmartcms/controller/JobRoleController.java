package com.zmartcms.controller;

import com.zmartcms.entity.JobRole;
import com.zmartcms.repository.JobRoleRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/job-roles")
public class JobRoleController extends GenericCrudController<JobRole, JobRoleRepository> {
    public JobRoleController(JobRoleRepository repository) {
        super(repository);
    }
}
