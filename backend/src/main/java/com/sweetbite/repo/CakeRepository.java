package com.sweetbite.repo;

import com.sweetbite.model.Cake;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CakeRepository extends JpaRepository<Cake, Long> { }
