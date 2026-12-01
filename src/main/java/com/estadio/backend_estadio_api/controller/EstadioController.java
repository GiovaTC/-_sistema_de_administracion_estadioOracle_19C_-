package com.estadio.backend_estadio_api.controller;

import com.estadio.backend_estadio_api.entity.Estadio;
import com.estadio.backend_estadio_api.service.EstadioService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/estadios")
public class EstadioController
{

    private final EstadioService service;

    public EstadioController(EstadioService service)
    {
        this.service = service;
    }

    @GetMapping
    public List<Estadio> listar()
    {
        return service.listar();
    }

    @GetMapping("/{id}")
    public Estadio buscar(@PathVariable Long id)
    {
        return service.buscar(id);
    }

    @PostMapping
    public Estadio guardar(@RequestBody Estadio estadio)
    {
        return service.guardar(estadio);
    }

    @PutMapping("/{id}")
    public Estadio actualizar(@PathVariable Long id, @RequestBody Estadio estadio)
    {
        Estadio actual = service.buscar(id);

        actual.setNombre(estadio.getNombre());
        actual.setCiudad(estadio.getCiudad());
        actual.setDireccion(estadio.getDireccion());
        actual.setCapacidad(estadio.getCapacidad());
        actual.setEstado(estadio.getEstado());

        return service.guardar(actual);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id)
    {
        service.eliminar(id);   
    }
}
