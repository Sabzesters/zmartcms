package com.zmartcms.controller;

import com.zmartcms.entity.PortfolioClient;
import com.zmartcms.repository.PortfolioClientRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/portfolio-clients")
public class PortfolioClientController extends GenericCrudController<PortfolioClient, PortfolioClientRepository> {
    public PortfolioClientController(PortfolioClientRepository repository) {
        super(repository);
    }
}
