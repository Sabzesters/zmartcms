package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.entity.PageComponent;
import com.zmartcms.repository.PageComponentRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/page-components")
public class PageComponentController extends GenericCrudController<PageComponent, PageComponentRepository> {

    public PageComponentController(PageComponentRepository repository) {
        super(repository);
    }

    @GetMapping("/by-page/{pageId}")
    public ResponseEntity<ApiResponse<List<PageComponent>>> getByPage(@PathVariable Long pageId) {
        List<PageComponent> components = repository.findByPageIdOrderBySortOrderAsc(pageId);
        return ResponseEntity.ok(ApiResponse.success(components));
    }

    @PutMapping("/reorder")
    public ResponseEntity<ApiResponse<Void>> reorder(@RequestBody List<Map<String, Long>> reorderList) {
        for (Map<String, Long> item : reorderList) {
            Long id = item.get("id");
            Long sortOrder = item.get("sortOrder");
            if (id != null && sortOrder != null) {
                repository.findById(id).ifPresent(component -> {
                    component.setSortOrder(sortOrder.intValue());
                    repository.save(component);
                });
            }
        }
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
