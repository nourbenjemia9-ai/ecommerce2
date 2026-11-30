package com.ecommerce.service;

import com.ecommerce.dto.ReviewDto;
import com.ecommerce.model.Product;
import com.ecommerce.model.ProductReview;
import com.ecommerce.model.User;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.ProductReviewRepository;
import com.ecommerce.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
@Slf4j
public class ReviewService {

    @Autowired
    private ProductReviewRepository reviewRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    public List<ReviewDto> getProductReviews(Integer productId) {
        return reviewRepository.findByProductId(productId).stream()
                .map(this::mapReviewToDto)
                .collect(Collectors.toList());
    }

    public ReviewDto addReview(Integer productId, Integer userId, Integer rating, String comment) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + productId));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        // Check if user already reviewed this product
        if (reviewRepository.findByProductIdAndUserId(productId, userId).isPresent()) {
            throw new RuntimeException("You have already reviewed this product");
        }

        ProductReview review = ProductReview.builder()
                .product(product)
                .user(user)
                .rating(rating)
                .comment(comment)
                .build();

        ProductReview savedReview = reviewRepository.save(review);

        // Update product rating
        updateProductRating(product);

        return mapReviewToDto(savedReview);
    }

    public ReviewDto updateReview(Integer reviewId, Integer rating, String comment) {
        ProductReview review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found with id: " + reviewId));

        review.setRating(rating);
        review.setComment(comment);

        ProductReview updatedReview = reviewRepository.save(review);
        updateProductRating(updatedReview.getProduct());

        return mapReviewToDto(updatedReview);
    }

    public void deleteReview(Integer reviewId) {
        ProductReview review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found with id: " + reviewId));

        Product product = review.getProduct();
        reviewRepository.deleteById(reviewId);
        updateProductRating(product);
    }

    private void updateProductRating(Product product) {
        List<ProductReview> reviews = reviewRepository.findByProductId(product.getId());

        if (reviews.isEmpty()) {
            product.setRating(BigDecimal.ZERO);
            product.setTotalReviews(0);
        } else {
            double avgRating = reviews.stream()
                    .mapToInt(ProductReview::getRating)
                    .average()
                    .orElse(0);

            product.setRating(BigDecimal.valueOf(Math.round(avgRating * 10.0) / 10.0));
            product.setTotalReviews(reviews.size());
        }

        productRepository.save(product);
    }

    private ReviewDto mapReviewToDto(ProductReview review) {
        return ReviewDto.builder()
                .id(review.getId())
                .productId(review.getProduct().getId())
                .userId(review.getUser().getId())
                .userName(review.getUser().getUsername())
                .rating(review.getRating())
                .comment(review.getComment())
                .createdAt(review.getCreatedAt())
                .build();
    }
}
