package com.sena.pcmatch.repository;

import com.sena.pcmatch.model.Component;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComponentRepository extends CrudRepository<Component, Integer> {
    List<Component> findAll();
}
