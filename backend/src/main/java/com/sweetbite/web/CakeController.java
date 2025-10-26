package com.sweetbite.web;

import com.sweetbite.model.Cake;
import com.sweetbite.repo.CakeRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/cakes")
public class CakeController {
    private final CakeRepository cakes;

    public CakeController(CakeRepository cakes) { this.cakes = cakes; }

    @GetMapping
    public List<Cake> all() { return cakes.findAll(); }

    @PostMapping
    public ResponseEntity<Cake> create(@Valid @RequestBody Cake cake) {
        Cake saved = cakes.save(cake);
        return ResponseEntity.created(URI.create("/api/cakes/" + saved.getId())).body(saved);
    }
}
