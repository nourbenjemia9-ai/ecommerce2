package com.ecommerce.dto;

import com.ecommerce.model.OrderStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDto {
    private Integer id;
    private Integer userId;
    private String userName;
    private BigDecimal totalPrice;
    private OrderStatus status;
    private String shippingAddress;
    private String paymentMethod;
    private String notes;
    private LocalDateTime orderDate;
    private LocalDateTime updatedAt;
    private List<OrderItemDto> items;
}
