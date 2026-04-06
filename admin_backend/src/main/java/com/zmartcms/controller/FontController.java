package com.zmartcms.controller;

import com.zmartcms.entity.Font;
import com.zmartcms.repository.FontRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/fonts")
public class FontController extends GenericCrudController<Font, FontRepository> {
    public FontController(FontRepository repository) {
        super(repository);
    }
}
