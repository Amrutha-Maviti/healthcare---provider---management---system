package com.healthcare.controller;

import com.healthcare.model.Provider;
import com.healthcare.service.ProviderService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import java.util.List;

@RestController
@RequestMapping("/api/providers")
@CrossOrigin(origins = "http://localhost:5173")
public class ProviderController {

    private final ProviderService service;

    public ProviderController(ProviderService service) {
        this.service = service;
    }

    @GetMapping
    public List<Provider> getAllProviders() {
        return service.getAllProviders();
    }

    @GetMapping("/{id}")
    public Provider getProviderById(@PathVariable Long id) {
        return service.getProviderById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Provider addProvider(@RequestBody Provider provider) {
        return service.addProvider(provider);
    }

    @PutMapping("/{id}")
    public Provider updateProvider(
            @PathVariable Long id,
            @RequestBody Provider provider) {
        return service.updateProvider(id, provider);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProvider(@PathVariable Long id) {
        service.deleteProvider(id);
    }
}
