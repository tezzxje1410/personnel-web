package com.example.backend.personnel;

import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PersonnelRepository extends JpaRepository<Personnel, UUID> {
}

