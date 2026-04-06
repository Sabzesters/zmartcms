package com.zmartcms.controller;

import com.zmartcms.entity.SeoAnalytics;
import com.zmartcms.repository.SeoAnalyticsRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/seo-analytics")
public class SeoAnalyticsController extends GenericCrudController<SeoAnalytics, SeoAnalyticsRepository> {
    public SeoAnalyticsController(SeoAnalyticsRepository repository) {
        super(repository);
    }
}
