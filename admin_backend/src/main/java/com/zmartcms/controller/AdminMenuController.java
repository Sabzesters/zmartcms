package com.zmartcms.controller;

import com.zmartcms.entity.AdminMenu;
import com.zmartcms.repository.AdminMenuRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin-menus")
public class AdminMenuController extends GenericCrudController<AdminMenu, AdminMenuRepository> {
    public AdminMenuController(AdminMenuRepository repository) {
        super(repository);
    }
}
