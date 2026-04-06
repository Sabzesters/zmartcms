package com.zmartcms.controller;

import com.zmartcms.entity.Portfolio;
import com.zmartcms.repository.PortfolioRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/portfolios")
public class PortfolioController extends GenericCrudController<Portfolio, PortfolioRepository> {
    public PortfolioController(PortfolioRepository repository) {
        super(repository);
    }
}
