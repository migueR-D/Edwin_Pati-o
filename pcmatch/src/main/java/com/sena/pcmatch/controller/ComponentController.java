package com.sena.pcmatch.controller;

import com.sena.pcmatch.model.Component;
import com.sena.pcmatch.repository.ComponentRepository;
import com.sena.pcmatch.service.ComponentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class ComponentController {

    private final ComponentService componentService;
    private final ComponentRepository componentRepository;

    @Autowired
    public ComponentController(ComponentService componentService, ComponentRepository componentRepository) {
        this.componentService = componentService;
        this.componentRepository = componentRepository;
    }

    // REST API Endpoints (/api/components)
    @GetMapping("/api/components")
    public ResponseEntity<List<Component>> getAllComponents() {
        return ResponseEntity.ok(componentService.getAllComponents());
    }

    @GetMapping("/api/components/{id}")
    public ResponseEntity<Component> getComponentById(@PathVariable Integer id) {
        return componentService.getComponentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/api/components")
    public ResponseEntity<Component> createComponent(@RequestBody Component component) {
        Component created = componentService.createComponent(component);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/api/components/{id}")
    public ResponseEntity<Component> updateComponent(@PathVariable Integer id, @RequestBody Component component) {
        Component updated = componentService.updateComponent(id, component);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/api/components/{id}")
    public ResponseEntity<Void> deleteComponent(@PathVariable Integer id) {
        componentService.deleteComponent(id);
        return ResponseEntity.noContent().build();
    }

    // Spring Guide style Endpoints (/demo/...)
    @PostMapping("/demo/add-component")
    public @ResponseBody String addNewComponent(
            @RequestParam String nombre,
            @RequestParam String categoria,
            @RequestParam String marca,
            @RequestParam BigDecimal precio,
            @RequestParam Integer stock) {
        Component c = new Component(nombre, categoria, marca, precio, stock);
        componentRepository.save(c);
        return "Saved";
    }

    @GetMapping("/demo/all-components")
    public @ResponseBody Iterable<Component> getAllComponentsDemo() {
        return componentRepository.findAll();
    }
}
