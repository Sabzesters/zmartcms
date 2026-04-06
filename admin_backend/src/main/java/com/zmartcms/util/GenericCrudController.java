package com.zmartcms.util;

import com.zmartcms.dto.ApiResponse;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.beans.PropertyDescriptor;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public abstract class GenericCrudController<T, R extends JpaRepository<T, Long>> {

    protected final R repository;

    protected GenericCrudController(R repository) {
        this.repository = repository;
    }

    @GetMapping("")
    public ResponseEntity<ApiResponse<List<T>>> getAll() {
        List<T> items = repository.findAll();
        return ResponseEntity.ok(ApiResponse.success(items));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<T>> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(item -> ResponseEntity.ok(ApiResponse.success(item)))
                .orElse(ResponseEntity.status(404).body(ApiResponse.error("Not found with id: " + id)));
    }

    @PostMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'DEVELOPER', 'DESIGNER')")
    public ResponseEntity<ApiResponse<T>> create(@RequestBody T entity) {
        T saved = repository.save(entity);
        return ResponseEntity.ok(ApiResponse.success(saved));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'DEVELOPER', 'DESIGNER')")
    public ResponseEntity<ApiResponse<T>> update(@PathVariable Long id, @RequestBody T entity) {
        return repository.findById(id)
                .map(existing -> {
                    String[] ignoreProperties = getNullAndIdPropertyNames(entity);
                    BeanUtils.copyProperties(entity, existing, ignoreProperties);
                    T updated = repository.save(existing);
                    return ResponseEntity.ok(ApiResponse.success(updated));
                })
                .orElse(ResponseEntity.status(404).body(ApiResponse.error("Not found with id: " + id)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'DEVELOPER', 'DESIGNER')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.status(404).body(ApiResponse.error("Not found with id: " + id));
        }
        repository.deleteById(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    @DeleteMapping("/bulk")
    @PreAuthorize("hasAnyRole('ADMIN', 'DEVELOPER', 'DESIGNER')")
    public ResponseEntity<ApiResponse<Void>> bulkDelete(@RequestBody List<Long> ids) {
        List<T> entities = repository.findAllById(ids);
        if (entities.isEmpty()) {
            return ResponseEntity.status(404).body(ApiResponse.error("No records found for the given ids"));
        }
        repository.deleteAll(entities);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    private String[] getNullAndIdPropertyNames(T source) {
        BeanWrapper wrapper = new BeanWrapperImpl(source);
        PropertyDescriptor[] descriptors = wrapper.getPropertyDescriptors();

        Set<String> nullAndIdNames = new HashSet<>();
        nullAndIdNames.add("id");

        for (PropertyDescriptor descriptor : descriptors) {
            String name = descriptor.getName();
            if (wrapper.isReadableProperty(name) && wrapper.getPropertyValue(name) == null) {
                nullAndIdNames.add(name);
            }
        }

        return nullAndIdNames.toArray(new String[0]);
    }
}
