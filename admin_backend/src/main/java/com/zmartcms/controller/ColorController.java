package com.zmartcms.controller;

import com.zmartcms.entity.Color;
import com.zmartcms.repository.ColorRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/colors")
public class ColorController extends GenericCrudController<Color, ColorRepository> {
    public ColorController(ColorRepository repository) {
        super(repository);
    }
}
