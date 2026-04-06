package com.zmartcms.controller;

import com.zmartcms.entity.Contract;
import com.zmartcms.repository.ContractRepository;
import com.zmartcms.util.GenericCrudController;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contracts")
public class ContractController extends GenericCrudController<Contract, ContractRepository> {
    public ContractController(ContractRepository repository) {
        super(repository);
    }
}
