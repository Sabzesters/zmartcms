package com.zmartcms.controller;

import com.zmartcms.entity.PortfolioService;
import com.zmartcms.repository.PortfolioServiceRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/portfolio-services")
public class PortfolioServiceController extends GenericCrudController<PortfolioService, PortfolioServiceRepository> {
    public PortfolioServiceController(PortfolioServiceRepository repository) {
        super(repository);
    }
}
