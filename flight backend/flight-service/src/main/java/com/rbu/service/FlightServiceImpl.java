package com.rbu.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.rbu.entity.Flight;
import com.rbu.repo.FlightRepository;

@Service
public class FlightServiceImpl implements FlightService {

    @Autowired
    FlightRepository repo;

    @Override
    public Flight save(Flight flight) {
        return repo.save(flight);
    }

    @Override
    public Flight findByCode(String code) {
        return repo.findById(code).orElse(null);
    }

    @Override
    public List<Flight> findAll() {
        return repo.findAll();
    }

    @Override
    public List<Flight> findByCarrier(String carrier) {
        return repo.findByCarrier(carrier);
    }

    @Override
    public List<Flight> findBySource(String source) {
        return repo.findBySource(source);
    }

    @Override
    public List<Flight> findByDestination(String destination) {
        return repo.findByDestination(destination);
    }

    @Override
    public List<Flight> findByRoute(String source, String destination) {
        return repo.findBySourceAndDestination(source, destination);
    }

    @Override
    public List<Flight> findByCostRange(double minCost, double maxCost) {
        return repo.findByCostBetween(minCost, maxCost);
    }

    @Override
    public void deleteByCode(String code) {
        repo.deleteById(code);
    }

}
