package com.sweetbite.web;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sweetbite.model.Order;
import com.sweetbite.model.OrderItem;
import com.sweetbite.repo.OrderRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderRepository orders;
    private final ObjectMapper objectMapper;

    public OrderController(OrderRepository orders, ObjectMapper objectMapper) {
        this.orders = orders;
        this.objectMapper = objectMapper;
    }

    @GetMapping
    public List<Order> all() {
        return orders.findAll();
    }

    @PostMapping
    public ResponseEntity<Order> create(@Valid @RequestBody Order order) throws JsonProcessingException {
        if (order.getItems() != null) {
            for (OrderItem item : order.getItems()) {
                item.setOrder(order);
                if (item.getCustomizationsJson() == null) {
                    // tolerate missing field from clients sending object under "customizations"
                    // leave as-is if already set
                }
            }
        }
        Order saved = orders.save(order);
        return ResponseEntity.created(URI.create("/api/orders/" + saved.getId())).body(saved);
    }
}
