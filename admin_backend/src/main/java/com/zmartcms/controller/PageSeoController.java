package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.entity.PageSeo;
import com.zmartcms.repository.PageSeoRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/page-seo")
public class PageSeoController extends GenericCrudController<PageSeo, PageSeoRepository> {

    public PageSeoController(PageSeoRepository repository) {
        super(repository);
    }

    @GetMapping("/by-page/{pageId}")
    public ResponseEntity<ApiResponse<PageSeo>> getByPage(@PathVariable Long pageId) {
        return repository.findByPageId(pageId)
                .map(seo -> ResponseEntity.ok(ApiResponse.success(seo)))
                .orElse(ResponseEntity.status(404).body(ApiResponse.error("No SEO record found for page: " + pageId)));
    }
}
