package com.zmartcms.controller;

import com.zmartcms.entity.ContactInformation;
import com.zmartcms.repository.ContactInformationRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact-information")
public class ContactInformationController extends GenericCrudController<ContactInformation, ContactInformationRepository> {
    public ContactInformationController(ContactInformationRepository repository) {
        super(repository);
    }
}
