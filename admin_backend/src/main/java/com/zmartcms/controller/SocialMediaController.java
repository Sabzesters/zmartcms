package com.zmartcms.controller;

import com.zmartcms.entity.SocialMedia;
import com.zmartcms.repository.SocialMediaRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/social-media")
public class SocialMediaController extends GenericCrudController<SocialMedia, SocialMediaRepository> {
    public SocialMediaController(SocialMediaRepository repository) {
        super(repository);
    }
}
