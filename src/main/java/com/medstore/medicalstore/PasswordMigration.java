package com.medstore.medicalstore;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

// Runs once at startup. Any plain-text password in the users table is replaced
// with its BCrypt hash, so the same password still works for that user.
// Passwords that are already hashed (starting with "$2") are left alone, so
// running it again does nothing.
@Component
public class PasswordMigration implements CommandLineRunner {

    private final AppUserRepository repository;
    private final PasswordEncoder encoder;

    public PasswordMigration(AppUserRepository repository, PasswordEncoder encoder) {
        this.repository = repository;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        for (AppUser user : repository.findAll()) {
            String stored = user.getPassword();
            if (stored != null && !stored.startsWith("$2")) {
                user.setPassword(encoder.encode(stored));
                repository.save(user);
            }
        }
    }
}
