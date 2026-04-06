package com.zmartcms;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.zmartcms.dto.LoginRequest;
import com.zmartcms.entity.AdminUser;
import com.zmartcms.entity.Color;
import com.zmartcms.entity.UserRole;
import com.zmartcms.repository.ColorRepository;
import com.zmartcms.repository.UserRepository;
import com.zmartcms.repository.UserRoleRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:h2:mem:testdb;MODE=MySQL;DB_CLOSE_DELAY=-1;DATABASE_TO_LOWER=TRUE",
        "spring.datasource.driver-class-name=org.h2.Driver",
        "spring.datasource.username=sa",
        "spring.datasource.password=",
        "spring.jpa.hibernate.ddl-auto=create-drop",
        "jwt.secret=test-secret-key-with-at-least-thirty-two-chars",
        "app.seed-default-users=false"
})
@AutoConfigureMockMvc
@Transactional
class SecurityIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserRoleRepository userRoleRepository;

    @Autowired
    private ColorRepository colorRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private UserRole adminRole;
    private UserRole userRole;

    @BeforeEach
    void setUp() {
        colorRepository.deleteAll();
        userRepository.deleteAll();
        userRoleRepository.deleteAll();

        adminRole = userRoleRepository.save(createRole("Admin"));
        userRole = userRoleRepository.save(createRole("User"));

        userRepository.save(createUser("admin", "admin-pass", adminRole, true));
        userRepository.save(createUser("basic", "basic-pass", userRole, true));
    }

    @Test
    void regularUserCannotWriteToCrudEndpoints() throws Exception {
        String token = loginAndGetToken("basic", "basic-pass");

        mockMvc.perform(post("/api/colors")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(colorPayload())))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminCanWriteToCrudEndpoints() throws Exception {
        String token = loginAndGetToken("admin", "admin-pass");

        mockMvc.perform(post("/api/colors")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(colorPayload())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.name").value("Ocean Blue"));
    }

    @Test
    void disabledUserTokenStopsWorkingImmediately() throws Exception {
        String token = loginAndGetToken("admin", "admin-pass");

        AdminUser admin = userRepository.findByUsername("admin").orElseThrow();
        admin.setStatus(false);
        userRepository.save(admin);

        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void roleChangesApplyToExistingTokens() throws Exception {
        String token = loginAndGetToken("admin", "admin-pass");

        AdminUser admin = userRepository.findByUsername("admin").orElseThrow();
        admin.setUserRole(userRole);
        userRepository.save(admin);

        mockMvc.perform(post("/api/colors")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(colorPayload())))
                .andExpect(status().isForbidden());
    }

    private String loginAndGetToken(String username, String password) throws Exception {
        LoginRequest request = new LoginRequest();
        request.setUsername(username);
        request.setPassword(password);

        String response = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();

        return objectMapper.readTree(response).path("data").path("token").asText();
    }

    private UserRole createRole(String name) {
        UserRole role = new UserRole();
        role.setName(name);
        role.setStatus(true);
        return role;
    }

    private AdminUser createUser(String username, String password, UserRole role, boolean enabled) {
        AdminUser user = new AdminUser();
        user.setUsername(username);
        user.setFirstName(username);
        user.setLastName("User");
        user.setEmail(username + "@example.com");
        user.setPassword(passwordEncoder.encode(password));
        user.setStatus(enabled);
        user.setUserRole(role);
        return user;
    }

    private Color colorPayload() {
        Color color = new Color();
        color.setName("Ocean Blue");
        color.setColorCode("#0055AA");
        color.setStatus(true);
        return color;
    }
}
