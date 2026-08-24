package com.sena.pcmatch.service;

import com.sena.pcmatch.model.Component;
import com.sena.pcmatch.repository.ComponentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ComponentService {

    private final ComponentRepository componentRepository;

    @Autowired
    public ComponentService(ComponentRepository componentRepository) {
        this.componentRepository = componentRepository;
    }

    public List<Component> getAllComponents() {
        return componentRepository.findAll();
    }

    public Optional<Component> getComponentById(Integer id) {
        return componentRepository.findById(id);
    }

    public Component createComponent(Component component) {
        return componentRepository.save(component);
    }

    public Component updateComponent(Integer id, Component details) {
        Component comp = componentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Componente no encontrado con ID: " + id));
        comp.setNombre(details.getNombre());
        comp.setCategoria(details.getCategoria());
        comp.setMarca(details.getMarca());
        comp.setPrecio(details.getPrecio());
        comp.setStock(details.getStock());
        return componentRepository.save(comp);
    }

    public void deleteComponent(Integer id) {
        if (!componentRepository.existsById(id)) {
            throw new IllegalArgumentException("Componente no encontrado con ID: " + id);
        }
        componentRepository.deleteById(id);
    }
}
