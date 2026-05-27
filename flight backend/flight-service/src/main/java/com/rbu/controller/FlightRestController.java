package com.rbu.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.rbu.entity.Flight;
import com.rbu.service.FlightService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/flight")
public class FlightRestController {

    @Autowired
    FlightService service;

    @PostMapping("/save")
    public Flight save(@RequestBody Flight flight) {
        return service.save(flight);
    }

    @GetMapping("/all")
    public List<Flight> findAll() {
        return service.findAll();
    }

    @GetMapping("/code/{code}")
    public Flight findByCode(@PathVariable String code) {
        return service.findByCode(code);
    }

    @GetMapping("/carrier/{carrier}")
    public List<Flight> findByCarrier(@PathVariable String carrier) {
        return service.findByCarrier(carrier);
    }

    @GetMapping("/source/{source}")
    public List<Flight> findBySource(@PathVariable String source) {
        return service.findBySource(source);
    }

    @GetMapping("/destination/{destination}")
    public List<Flight> findByDestination(@PathVariable String destination) {
        return service.findByDestination(destination);
    }

    @GetMapping("/route/{source}/{destination}")
    public List<Flight> findByRoute(@PathVariable String source, @PathVariable String destination) {
        return service.findByRoute(source, destination);
    }

    @GetMapping("/cost/{min}/{max}")
    public List<Flight> findByCostRange(@PathVariable double min, @PathVariable double max) {
        return service.findByCostRange(min, max);
    }

    @DeleteMapping("/delete/{code}")
    public String deleteByCode(@PathVariable String code) {
        service.deleteByCode(code);
        return "Flight Deleted Successfully";
    }
}
