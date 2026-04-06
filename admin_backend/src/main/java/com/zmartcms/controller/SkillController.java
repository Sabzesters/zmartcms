package com.zmartcms.controller;

import com.zmartcms.entity.Skill;
import com.zmartcms.repository.SkillRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/skills")
public class SkillController extends GenericCrudController<Skill, SkillRepository> {
    public SkillController(SkillRepository repository) {
        super(repository);
    }
}
