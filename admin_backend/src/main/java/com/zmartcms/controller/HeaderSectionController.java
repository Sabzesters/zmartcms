package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.entity.HeaderSection;
import com.zmartcms.repository.HeaderSectionRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/header-sections")
public class HeaderSectionController extends GenericCrudController<HeaderSection, HeaderSectionRepository> {

    public HeaderSectionController(HeaderSectionRepository repository) {
        super(repository);
    }

    @GetMapping("/by-template/{templateId}")
    public ResponseEntity<ApiResponse<List<HeaderSection>>> getByTemplate(@PathVariable Long templateId) {
        List<HeaderSection> sections = repository.findByHeaderTemplateId(templateId);
        return ResponseEntity.ok(ApiResponse.success(sections));
    }
}
