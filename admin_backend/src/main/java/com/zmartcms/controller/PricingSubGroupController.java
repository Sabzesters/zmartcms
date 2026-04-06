package com.zmartcms.controller;

import com.zmartcms.entity.PricingSubGroup;
import com.zmartcms.repository.PricingSubGroupRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pricing-sub-groups")
public class PricingSubGroupController extends GenericCrudController<PricingSubGroup, PricingSubGroupRepository> {
    public PricingSubGroupController(PricingSubGroupRepository repository) {
        super(repository);
    }
}
