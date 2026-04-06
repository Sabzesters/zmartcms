package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.entity.Page;
import com.zmartcms.repository.PageRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pages")
public class PageController extends GenericCrudController<Page, PageRepository> {

    public PageController(PageRepository repository) {
        super(repository);
    }

    @GetMapping("/by-website/{websiteId}")
    public ResponseEntity<ApiResponse<List<Page>>> getByWebsite(@PathVariable Long websiteId) {
        List<Page> pages = repository.findByWebsiteId(websiteId);
        return ResponseEntity.ok(ApiResponse.success(pages));
    }
}
