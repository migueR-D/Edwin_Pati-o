package com.sena.pcmatch.config;

import com.sena.pcmatch.model.Component;
import com.sena.pcmatch.repository.ComponentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.Arrays;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(ComponentRepository componentRepository) {
        return args -> {
            if (componentRepository.count() == 0) {
                componentRepository.saveAll(Arrays.asList(
                    new Component("AMD Ryzen 7 7800X3D", "Procesador", "AMD", new BigDecimal("419.99"), 15),
                    new Component("NVIDIA GeForce RTX 4070 Super", "Tarjeta Gráfica", "NVIDIA", new BigDecimal("599.00"), 8),
                    new Component("Corsair Vengeance DDR5 32GB (2x16GB)", "Memoria RAM", "Corsair", new BigDecimal("129.99"), 25),
                    new Component("ASUS ROG Strix B650E-F Gaming WiFi", "Placa Base", "ASUS", new BigDecimal("269.00"), 12),
                    new Component("Samsung 990 PRO 2TB NVMe M.2", "Almacenamiento", "Samsung", new BigDecimal("179.99"), 30),
                    new Component("Corsair RM850e 850W 80+ Gold", "Fuente de Poder", "Corsair", new BigDecimal("119.99"), 18)
                ));
            }
        };
    }
}
