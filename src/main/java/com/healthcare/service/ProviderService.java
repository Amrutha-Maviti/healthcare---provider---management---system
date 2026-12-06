package com.healthcare.service;

import com.healthcare.model.Provider;
import com.healthcare.repository.ProviderRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class ProviderService {

    private final ProviderRepository repository;

    public ProviderService(ProviderRepository repository) {
        this.repository = repository;
    }

    public List<Provider> getAllProviders() {
        return repository.findAll();
    }

    public Provider getProviderById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Provider not found"));
    }

    public Provider addProvider(Provider provider) {
        provider.setId(null);
        return repository.save(provider);
    }

    public Provider updateProvider(Long id, Provider details) {
        Provider provider = getProviderById(id);

        provider.setName(details.getName());
        provider.setSpecialization(details.getSpecialization());
        provider.setEmail(details.getEmail());
        provider.setPhone(details.getPhone());
        provider.setStatus(details.getStatus());

        return repository.save(provider);
    }

    public void deleteProvider(Long id) {
        repository.delete(getProviderById(id));
    }
}
