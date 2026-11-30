package com.ecommerce.controller;

import com.ecommerce.dto.CartItemDto;
import com.ecommerce.service.CartService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/cart")
@Slf4j
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<CartItemDto>> getCartItems(@PathVariable Integer userId) {
        log.info("Fetching cart items for user: {}", userId);
        List<CartItemDto> cartItems = cartService.getCartItems(userId);
        return ResponseEntity.ok(cartItems);
    }

    @PostMapping("/add")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<CartItemDto> addToCart(
            @RequestParam Integer userId,
            @RequestParam Integer productId,
            @RequestParam(defaultValue = "1") Integer quantity) {
        log.info("Adding product {} to cart for user {}", productId, userId);
        CartItemDto cartItem = cartService.addToCart(userId, productId, quantity);
        return ResponseEntity.status(HttpStatus.CREATED).body(cartItem);
    }

    @PutMapping("/update")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<CartItemDto> updateCartItem(
            @RequestParam Integer userId,
            @RequestParam Integer productId,
            @RequestParam Integer quantity) {
        log.info("Updating cart item for user {} product {}", userId, productId);
        CartItemDto cartItem = cartService.updateCartItem(userId, productId, quantity);
        return ResponseEntity.ok(cartItem);
    }

    @DeleteMapping("/remove")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> removeFromCart(
            @RequestParam Integer userId,
            @RequestParam Integer productId) {
        log.info("Removing product {} from cart for user {}", productId, userId);
        cartService.removeFromCart(userId, productId);
        return ResponseEntity.ok(new MessageResponse("Item removed from cart"));
    }

    @DeleteMapping("/clear")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> clearCart(@RequestParam Integer userId) {
        log.info("Clearing cart for user: {}", userId);
        cartService.clearCart(userId);
        return ResponseEntity.ok(new MessageResponse("Cart cleared successfully"));
    }

    @GetMapping("/total/{userId}")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<BigDecimal> getCartTotal(@PathVariable Integer userId) {
        log.info("Calculating cart total for user: {}", userId);
        BigDecimal total = cartService.getCartTotal(userId);
        return ResponseEntity.ok(total);
    }

    @lombok.Data
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class MessageResponse {
        private String message;
    }
}
