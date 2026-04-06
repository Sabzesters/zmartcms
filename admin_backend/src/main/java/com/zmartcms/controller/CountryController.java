package com.zmartcms.controller;

import com.zmartcms.entity.Country;
import com.zmartcms.repository.CountryRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/countries")
public class CountryController extends GenericCrudController<Country, CountryRepository> {
    public CountryController(CountryRepository repository) {
        super(repository);
    }
}
