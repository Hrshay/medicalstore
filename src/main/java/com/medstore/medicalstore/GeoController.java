package com.medstore.medicalstore;

import java.util.List;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Used by the dashboard forms. Only logged-in users can reach /api/** (see SecurityConfig).
// POST saves a row: a new ID adds a row, an existing ID updates it.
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
    public Country saveCountry(@RequestBody Country country) { return countries.save(country); }

    @DeleteMapping("/countries/{id}")
    public void deleteCountry(@PathVariable Integer id) { countries.deleteById(id); }

    @GetMapping("/states")
    public List<State> listStates() { return states.findAll(); }

    @PostMapping("/states")
    public State saveState(@RequestBody State state) { return states.save(state); }

    @DeleteMapping("/states/{id}")
    public void deleteState(@PathVariable Integer id) { states.deleteById(id); }

    @GetMapping("/cities")
    public List<City> listCities() { return cities.findAll(); }

    @PostMapping("/cities")
    public City saveCity(@RequestBody City city) { return cities.save(city); }

    @DeleteMapping("/cities/{id}")
    public void deleteCity(@PathVariable String id) { cities.deleteById(id); }
}
