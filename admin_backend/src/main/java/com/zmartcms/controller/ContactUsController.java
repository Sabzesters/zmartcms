package com.zmartcms.controller;

import com.zmartcms.entity.ContactUs;
import com.zmartcms.repository.ContactUsRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact-us")
public class ContactUsController extends GenericCrudController<ContactUs, ContactUsRepository> {
    public ContactUsController(ContactUsRepository repository) {
        super(repository);
    }
}
