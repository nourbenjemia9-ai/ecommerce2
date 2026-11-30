package com.ecommerce.controller;

import com.ecommerce.dto.ReviewDto;
import com.ecommerce.service.ReviewService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/reviews")
@Slf4j
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @GetMapping("/product/{productId}")
    public ResponseEntity<List<ReviewDto>> getProductReviews(@PathVariable Integer productId) {
        log.info("Fetching reviews for product: {}", productId);
        List<ReviewDto> reviews = reviewService.getProductReviews(productId);
        return ResponseEntity.ok(reviews);
    }

    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<ReviewDto> addReview(
            @RequestParam Integer productId,
            @RequestParam Integer userId,
            @RequestParam Integer rating,
            @RequestParam(required = false) String comment) {
        log.info("Adding review for product {} by user {}", productId, userId);
        ReviewDto review = reviewService.addReview(productId, userId, rating, comment);
        return ResponseEntity.status(HttpStatus.CREATED).body(review);
    }

    @PutMapping("/{reviewId}")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<ReviewDto> updateReview(
            @PathVariable Integer reviewId,
            @RequestParam Integer rating,
            @RequestParam(required = false) String comment) {
        log.info("Updating review with id: {}", reviewId);
        ReviewDto review = reviewService.updateReview(reviewId, rating, comment);
        return ResponseEntity.ok(review);
    }

    @DeleteMapping("/{reviewId}")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> deleteReview(@PathVariable Integer reviewId) {
        log.info("Deleting review with id: {}", reviewId);
        reviewService.deleteReview(reviewId);
        return ResponseEntity.ok(new MessageResponse("Review deleted successfully"));
    }

    @lombok.Data
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class MessageResponse {
        private String message;
    }
}
