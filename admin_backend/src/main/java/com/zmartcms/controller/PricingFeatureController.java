package com.zmartcms.controller;

import com.zmartcms.entity.PricingFeature;
import com.zmartcms.repository.PricingFeatureRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pricing-features")
public class PricingFeatureController extends GenericCrudController<PricingFeature, PricingFeatureRepository> {
    public PricingFeatureController(PricingFeatureRepository repository) {
        super(repository);
    }
}
