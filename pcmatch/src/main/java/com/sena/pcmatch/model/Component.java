package com.sena.pcmatch.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import java.math.BigDecimal;

@Entity
@Table(name = "componentes")
public class Component {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    // 1. Nombre del componente
    @Column(nullable = false, length = 150)
    private String nombre;

    // 2. Categoría (ej: Procesador, GPU, RAM, etc.)
    @Column(nullable = false, length = 100)
    private String categoria;

    // 3. Marca (ej: AMD, Intel, NVIDIA, Corsair)
    @Column(nullable = false, length = 80)
    private String marca;

    // 4. Precio
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal precio;

    // 5. Stock (Cantidad disponible)
    @Column(nullable = false)
    private Integer stock;

    public Component() {
    }

    public Component(String nombre, String categoria, String marca, BigDecimal precio, Integer stock) {
        this.nombre = nombre;
        this.categoria = categoria;
        this.marca = marca;
        this.precio = precio;
        this.stock = stock;
    }

    // Getters and Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public String getMarca() {
        return marca;
    }

    public void setMarca(String marca) {
        this.marca = marca;
    }

    public BigDecimal getPrecio() {
        return precio;
    }

    public void setPrecio(BigDecimal precio) {
        this.precio = precio;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }
}
