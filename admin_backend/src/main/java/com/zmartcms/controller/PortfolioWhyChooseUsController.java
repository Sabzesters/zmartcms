package com.zmartcms.controller;

import com.zmartcms.entity.PortfolioWhyChooseUs;
import com.zmartcms.repository.PortfolioWhyChooseUsRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/portfolio-why-choose-us")
public class PortfolioWhyChooseUsController extends GenericCrudController<PortfolioWhyChooseUs, PortfolioWhyChooseUsRepository> {
    public PortfolioWhyChooseUsController(PortfolioWhyChooseUsRepository repository) {
        super(repository);
    }
}
