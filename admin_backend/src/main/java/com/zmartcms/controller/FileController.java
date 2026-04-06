package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/files")
public class FileController {

    private final FileStorageService fileStorageService;

    public FileController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    @PostMapping("/upload")
    @PreAuthorize("hasAnyRole('ADMIN', 'DEVELOPER', 'DESIGNER')")
    public ResponseEntity<ApiResponse<String>> upload(@RequestParam("file") MultipartFile file) {
        String filename = fileStorageService.store(file);
        return ResponseEntity.ok(ApiResponse.success(filename));
    }

    @DeleteMapping("/{filename}")
    @PreAuthorize("hasAnyRole('ADMIN', 'DEVELOPER', 'DESIGNER')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable String filename) {
        fileStorageService.delete(filename);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
