package com.medstore.medicalstore;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Used by the dashboard forms. Only logged-in users can reach /api/** (see SecurityConfig).
@RestController
@RequestMapping("/api")
public class GeoController {

    private final CountryRepository countries;
    private final StateRepository states;
    private final CityRepository cities;

    public GeoController(CountryRepository countries, StateRepository states, CityRepository cities) {
        this.countries = countries;
        this.states = states;
        this.cities = cities;
    }

    @GetMapping("/countries")
    public List<Country> listCountries() { return countries.findAll(); }

    @PostMapping("/countries")
    public Country addCountry(@RequestBody Country country) { return countries.save(country); }

    @GetMapping("/states")
    public List<State> listStates() { return states.findAll(); }

    @PostMapping("/states")
    public State addState(@RequestBody State state) { return states.save(state); }

    @GetMapping("/cities")
    public List<City> listCities() { return cities.findAll(); }

    @PostMapping("/cities")
    public City addCity(@RequestBody City city) { return cities.save(city); }
}
