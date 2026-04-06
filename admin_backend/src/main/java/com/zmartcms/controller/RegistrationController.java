package com.zmartcms.controller;

import com.zmartcms.entity.Registration;
import com.zmartcms.repository.RegistrationRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/registrations")
public class RegistrationController extends GenericCrudController<Registration, RegistrationRepository> {
    public RegistrationController(RegistrationRepository repository) {
        super(repository);
    }
}
