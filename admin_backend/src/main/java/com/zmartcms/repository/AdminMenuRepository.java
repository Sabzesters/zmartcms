package com.zmartcms.repository;

import com.zmartcms.entity.AdminMenu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdminMenuRepository extends JpaRepository<AdminMenu, Long> {
    List<AdminMenu> findAllByOrderBySortOrderAsc();
    List<AdminMenu> findByStatusTrue();
}
