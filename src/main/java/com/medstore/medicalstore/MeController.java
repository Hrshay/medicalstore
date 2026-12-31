package com.medstore.medicalstore;

import java.util.Map;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Who is logged in: used for the welcome line on the store page.
@RestController
@RequestMapping("/api")
public class MeController {

    private final AppUserRepository users;

    public MeController(AppUserRepository users) {
        this.users = users;
    }

    @GetMapping("/me")
    public Map<String, String> me(Authentication auth) {
        String username = auth.getName();
        String name = users.findByUsername(username)
                .map(AppUser::getFullName)
                .filter(n -> n != null && !n.isBlank())
                .orElse(username);
        return Map.of("username", username, "name", name);
    }
}
