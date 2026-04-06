package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.entity.FooterSection;
import com.zmartcms.repository.FooterSectionRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/footer-sections")
public class FooterSectionController extends GenericCrudController<FooterSection, FooterSectionRepository> {

    public FooterSectionController(FooterSectionRepository repository) {
        super(repository);
    }

    @GetMapping("/by-template/{templateId}")
    public ResponseEntity<ApiResponse<List<FooterSection>>> getByTemplate(@PathVariable Long templateId) {
        List<FooterSection> sections = repository.findByFooterTemplateId(templateId);
        return ResponseEntity.ok(ApiResponse.success(sections));
    }
}
