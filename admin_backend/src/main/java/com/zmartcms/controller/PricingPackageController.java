package com.zmartcms.controller;

import com.zmartcms.entity.PricingPackage;
import com.zmartcms.repository.PricingPackageRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pricing-packages")
public class PricingPackageController extends GenericCrudController<PricingPackage, PricingPackageRepository> {
    public PricingPackageController(PricingPackageRepository repository) {
        super(repository);
    }
}
