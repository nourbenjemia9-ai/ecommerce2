package com.ecommerce.repository;

import com.ecommerce.model.ProductReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductReviewRepository extends JpaRepository<ProductReview, Integer> {
    List<ProductReview> findByProductId(Integer productId);

    Optional<ProductReview> findByProductIdAndUserId(Integer productId, Integer userId);
}
