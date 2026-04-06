package com.zmartcms.controller;

import com.zmartcms.entity.PortfolioCategory;
import com.zmartcms.repository.PortfolioCategoryRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/portfolio-categories")
public class PortfolioCategoryController extends GenericCrudController<PortfolioCategory, PortfolioCategoryRepository> {
    public PortfolioCategoryController(PortfolioCategoryRepository repository) {
        super(repository);
    }
}
