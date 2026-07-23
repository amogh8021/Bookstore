package com.example.bookStore.demo.Service;

import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.util.unit.DataSize;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.*;
import java.util.Objects;
import java.util.UUID;

@Service
@Slf4j
public class FileStorageService {

    @Value("${spring.servlet.multipart.max-file-size:2MB}")
    private DataSize maxSize;

    @Value("${file.upload-dir:./uploads}")
    private String uploadDir;

    private Path path;

    @PostConstruct
    public void init() {
        this.path = Paths.get(uploadDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.path);
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory!", e);
        }
    }

    public String uploadFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Failed to store empty file.");
        }

        String contentType = file.getContentType();
        DataSize fileSize = DataSize.ofBytes(file.getSize());

        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("Only image files are allowed.");
        }

        if (fileSize.compareTo(maxSize) > 0) {
            throw new IllegalArgumentException("File size exceeds maximum allowed size of " + maxSize.toMegabytes() + "MB");
        }

        String originalFilename = StringUtils.cleanPath(Objects.requireNonNull(file.getOriginalFilename()));
        if (originalFilename.contains("..")) {
            throw new IllegalArgumentException("Filename contains invalid path sequence: " + originalFilename);
        }

        try {
            String uniqueFileName = UUID.randomUUID().toString() + "_" + originalFilename;
            Path targetLocation = this.path.resolve(uniqueFileName);

            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            return uniqueFileName;

        } catch (IOException ex) {
            throw new RuntimeException("Could not store file. Please try again!", ex);
        }
    }

    public Resource loadFile(String fileName) {
        try {
            Path filePath = getSecurePath(fileName);
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists() || resource.isReadable()) {
                return resource;
            } else {
                throw new RuntimeException("File not found: " + fileName);
            }
        } catch (MalformedURLException ex) {
            throw new RuntimeException("File not found: " + fileName, ex);
        }
    }

    public void deleteFile(String fileName) {
        try {
            Path filePath = getSecurePath(fileName);
            Files.deleteIfExists(filePath);
        } catch (IOException ex) {
            log.error("Could not delete file: {}", fileName, ex);
        }
    }

    public boolean exists(String fileName) {
        Path filePath = getSecurePath(fileName);
        return Files.exists(filePath);
    }

    private Path getSecurePath(String fileName) {
        Path filePath = this.path.resolve(fileName).normalize();
        if (!filePath.startsWith(this.path)) {
            throw new SecurityException("Cannot access files outside the upload directory.");
        }
        return filePath;
    }
}