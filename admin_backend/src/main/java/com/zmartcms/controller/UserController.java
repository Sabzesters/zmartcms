package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.entity.AdminUser;
import com.zmartcms.repository.UserRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController extends GenericCrudController<AdminUser, UserRepository> {

    public UserController(UserRepository repository) {
        super(repository);
    }

    @Override
    @GetMapping("")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AdminUser>>> getAll() {
        return super.getAll();
    }

    @Override
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<AdminUser>> getById(@PathVariable Long id) {
        return super.getById(id);
    }

    @Override
    @PostMapping("")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<AdminUser>> create(@RequestBody AdminUser entity) {
        return super.create(entity);
    }

    @Override
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<AdminUser>> update(@PathVariable Long id, @RequestBody AdminUser entity) {
        return super.update(id, entity);
    }

    @Override
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        return super.delete(id);
    }

    @Override
    @DeleteMapping("/bulk")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> bulkDelete(@RequestBody List<Long> ids) {
        return super.bulkDelete(ids);
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<AdminUser>> getProfile() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            return ResponseEntity.status(401).body(ApiResponse.error("Not authenticated"));
        }
        String username = auth.getName();
        return repository.findByUsername(username)
                .map(user -> ResponseEntity.ok(ApiResponse.success(user)))
                .orElse(ResponseEntity.status(404).body(ApiResponse.error("User not found")));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<AdminUser>> updateProfile(@RequestBody AdminUser updatedUser) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            return ResponseEntity.status(401).body(ApiResponse.error("Not authenticated"));
        }
        String username = auth.getName();
        return repository.findByUsername(username)
                .map(existing -> {
                    if (updatedUser.getFirstName() != null) existing.setFirstName(updatedUser.getFirstName());
                    if (updatedUser.getLastName() != null) existing.setLastName(updatedUser.getLastName());
                    if (updatedUser.getEmail() != null) existing.setEmail(updatedUser.getEmail());
                    AdminUser saved = repository.save(existing);
                    return ResponseEntity.ok(ApiResponse.success(saved));
                })
                .orElse(ResponseEntity.status(404).body(ApiResponse.error("User not found")));
    }
}
