package com.medprocurehub.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileSystemStorageService implements StorageService {

    private final Path storageRoot = Path.of("uploads");

    @Override
    public String storeFile(MultipartFile file, String directory) {
        if (file == null || file.isEmpty()) {
            return null;
        }

        try {
            Path targetDirectory = storageRoot.resolve(directory);
            Files.createDirectories(targetDirectory);

            String originalFilename = Path.of(file.getOriginalFilename() != null ? file.getOriginalFilename() : "file").getFileName().toString();
            String extension = "";
            int dotIndex = originalFilename.lastIndexOf('.');
            if (dotIndex >= 0) {
                extension = originalFilename.substring(dotIndex);
            }
            String fileName = UUID.randomUUID() + extension;
            Path targetFile = targetDirectory.resolve(fileName);
            Files.copy(file.getInputStream(), targetFile, StandardCopyOption.REPLACE_EXISTING);
            return targetFile.toString().replace("\\", "/");
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file", e);
        }
    }
}
