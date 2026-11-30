package com.ecommerce.config;

import com.ecommerce.model.Category;
import com.ecommerce.model.Product;
import com.ecommerce.model.Role;
import com.ecommerce.model.User;
import com.ecommerce.repository.CategoryRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initializeData(
            UserRepository userRepository,
            CategoryRepository categoryRepository,
            ProductRepository productRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            if (userRepository.existsByUsername("admin")) {
                User admin = userRepository.findByUsername("admin").orElseThrow();
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setEmail("admin@example.com");
                admin.setFirstName("Admin");
                admin.setLastName("User");
                admin.setRole(Role.ADMIN);
                admin.setIsActive(true);
                userRepository.save(admin);
            } else {
                User admin = User.builder()
                        .username("admin")
                        .email("admin@example.com")
                        .password(passwordEncoder.encode("admin123"))
                        .firstName("Admin")
                        .lastName("User")
                        .role(Role.ADMIN)
                        .isActive(true)
                        .build();
                userRepository.save(admin);
            }

            if (userRepository.existsByUsername("user")) {
                User user = userRepository.findByUsername("user").orElseThrow();
                user.setPassword(passwordEncoder.encode("user123"));
                user.setEmail("user@example.com");
                user.setFirstName("John");
                user.setLastName("Doe");
                user.setRole(Role.USER);
                user.setIsActive(true);
                userRepository.save(user);
            } else {
                User user = User.builder()
                        .username("user")
                        .email("user@example.com")
                        .password(passwordEncoder.encode("user123"))
                        .firstName("John")
                        .lastName("Doe")
                        .role(Role.USER)
                        .isActive(true)
                        .build();
                userRepository.save(user);
            }

            if (categoryRepository.count() == 0) {
                List<Category> categories = new ArrayList<>();
                categories.add(Category.builder()
                        .name("Electronics")
                        .description("Devices, gadgets, and accessories")
                        .imageUrl("https://picsum.photos/seed/electronics/400/300")
                        .isActive(true)
                        .build());
                categories.add(Category.builder()
                        .name("Books")
                        .description("Fiction, non-fiction, and textbooks")
                        .imageUrl("https://picsum.photos/seed/books/400/300")
                        .isActive(true)
                        .build());
                categories.add(Category.builder()
                        .name("Clothing")
                        .description("Apparel for men, women, and children")
                        .imageUrl("https://picsum.photos/seed/clothing/400/300")
                        .isActive(true)
                        .build());
                categoryRepository.saveAll(categories);
            }

            if (productRepository.count() == 0) {
                List<Category> categories = categoryRepository.findAll();
                if (!categories.isEmpty()) {
                    Category electronics = categories.stream()
                            .filter(c -> "Electronics".equalsIgnoreCase(c.getName()))
                            .findFirst()
                            .orElse(categories.get(0));
                    Category books = categories.stream()
                            .filter(c -> "Books".equalsIgnoreCase(c.getName()))
                            .findFirst()
                            .orElse(categories.get(0));
                    Category clothing = categories.stream()
                            .filter(c -> "Clothing".equalsIgnoreCase(c.getName()))
                            .findFirst()
                            .orElse(categories.get(0));

                    List<Product> products = new ArrayList<>();
                    products.add(Product.builder()
                            .name("Wireless Headphones")
                            .description("Noise-cancelling wireless headphones with long battery life.")
                            .price(BigDecimal.valueOf(99.99))
                            .imageUrl("https://picsum.photos/seed/headphones/400/300")
                            .category(electronics)
                            .stockQuantity(50)
                            .rating(BigDecimal.valueOf(4.5))
                            .totalReviews(18)
                            .isActive(true)
                            .build());
                    products.add(Product.builder()
                            .name("Smartphone")
                            .description("Latest model smartphone with high-resolution display.")
                            .price(BigDecimal.valueOf(699.99))
                            .imageUrl("https://picsum.photos/seed/smartphone/400/300")
                            .category(electronics)
                            .stockQuantity(25)
                            .rating(BigDecimal.valueOf(4.7))
                            .totalReviews(32)
                            .isActive(true)
                            .build());
                    products.add(Product.builder()
                            .name("Classic Novel")
                            .description("A timeless literary classic for every bookshelf.")
                            .price(BigDecimal.valueOf(14.99))
                            .imageUrl("https://picsum.photos/seed/book/400/300")
                            .category(books)
                            .stockQuantity(100)
                            .rating(BigDecimal.valueOf(4.9))
                            .totalReviews(54)
                            .isActive(true)
                            .build());
                    products.add(Product.builder()
                            .name("Men's T-Shirt")
                            .description("Comfortable cotton t-shirt available in multiple colors.")
                            .price(BigDecimal.valueOf(19.99))
                            .imageUrl("https://picsum.photos/seed/tshirt/400/300")
                            .category(clothing)
                            .stockQuantity(75)
                            .rating(BigDecimal.valueOf(4.3))
                            .totalReviews(12)
                            .isActive(true)
                            .build());

                    productRepository.saveAll(products);
                }
            }
        };
    }
}
