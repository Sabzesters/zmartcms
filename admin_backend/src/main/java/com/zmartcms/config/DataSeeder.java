package com.zmartcms.config;

import com.zmartcms.entity.*;
import com.zmartcms.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final UserRoleRepository userRoleRepository;
    private final PasswordEncoder passwordEncoder;
    private final boolean seedDefaultUsers;

    public DataSeeder(UserRepository userRepository, UserRoleRepository userRoleRepository,
                      PasswordEncoder passwordEncoder,
                      @Value("${app.seed-default-users:false}") boolean seedDefaultUsers) {
        this.userRepository = userRepository;
        this.userRoleRepository = userRoleRepository;
        this.passwordEncoder = passwordEncoder;
        this.seedDefaultUsers = seedDefaultUsers;
    }

    @Override
    public void run(String... args) {
        if (!seedDefaultUsers) {
            return;
        }

        if (userRoleRepository.count() == 0) {
            createRole("Admin");
            createRole("Developer");
            createRole("Designer");
            createRole("User");
        }

        if (userRepository.count() == 0) {
            UserRole adminRole = userRoleRepository.findByName("Admin").orElse(null);
            UserRole devRole = userRoleRepository.findByName("Developer").orElse(null);

            AdminUser admin = new AdminUser();
            admin.setFirstName("Admin");
            admin.setLastName("Admin");
            admin.setUsername("admin");
            admin.setEmail("admin@zmartcms.com");
            admin.setPassword(passwordEncoder.encode("admin@1987"));
            admin.setUserRole(adminRole);
            admin.setStatus(true);
            userRepository.save(admin);

            AdminUser dev = new AdminUser();
            dev.setFirstName("Developer");
            dev.setLastName("Php");
            dev.setUsername("developer");
            dev.setEmail("developer@zmartcms.com");
            dev.setPassword(passwordEncoder.encode("php@1987"));
            dev.setUserRole(devRole);
            dev.setStatus(true);
            userRepository.save(dev);
        }
    }

    private void createRole(String name) {
        UserRole role = new UserRole();
        role.setName(name);
        role.setStatus(true);
        userRoleRepository.save(role);
    }
}
