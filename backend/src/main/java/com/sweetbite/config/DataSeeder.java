package com.sweetbite.config;

import com.sweetbite.model.Cake;
import com.sweetbite.repo.CakeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedCakes(CakeRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                Cake a = new Cake(); a.setName("Chocolate Truffle"); a.setPrice(24.99); a.setImageUrl(""); repo.save(a);
                Cake b = new Cake(); b.setName("Red Velvet"); b.setPrice(26.99); b.setImageUrl(""); repo.save(b);
                Cake c = new Cake(); c.setName("Vanilla Dream"); c.setPrice(19.99); c.setImageUrl(""); repo.save(c);
            }
        };
    }
}
