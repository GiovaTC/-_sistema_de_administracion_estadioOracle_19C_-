package com.estadio.backend_estadio_api.service;

import com.estadio.backend_estadio_api.entity.Estadio;
import com.estadio.backend_estadio_api.repository.EstadioRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EstadioService {

    private final EstadioRepository repository;

    public EstadioService(EstadioRepository repository)
    {
        this.repository = repository;
    }

    public List<Estadio> listar()
    {
        return repository.findAll();
    }

    public Estadio buscar(Long id)
    {
        return repository.findById(id).orElseThrow(() ->
                new RuntimeException("ESTADIO no encontrado!"));
    }

    // GUARDAR.
    public Estadio guardar(Estadio estadio)
    {
        return repository.save(estadio);
    }

    public void eliminar(Long id)
    {
        if (!repository.existsById(id))
        {
            throw new RuntimeException(
                    "ESTADIO no encontrado!");
        }

        repository.deleteById(id);
    }
}   
