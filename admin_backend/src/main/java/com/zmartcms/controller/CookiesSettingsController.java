package com.zmartcms.controller;

import com.zmartcms.entity.CookiesSettings;
import com.zmartcms.repository.CookiesSettingsRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cookies-settings")
public class CookiesSettingsController extends GenericCrudController<CookiesSettings, CookiesSettingsRepository> {
    public CookiesSettingsController(CookiesSettingsRepository repository) {
        super(repository);
    }
}
