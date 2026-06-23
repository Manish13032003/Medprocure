package com.medprocurehub.service;

import com.medprocurehub.dto.InventoryUpdateDto;
import com.medprocurehub.dto.ProductRequestDto;
import com.medprocurehub.dto.ProductResponseDto;
import com.medprocurehub.entity.Product;
import com.medprocurehub.entity.Supplier;
import com.medprocurehub.repository.ProductRepository;
import com.medprocurehub.repository.SupplierRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final SupplierRepository supplierRepository;
    private final StorageService storageService;

    public ProductService(ProductRepository productRepository,
                          SupplierRepository supplierRepository,
                          StorageService storageService) {
        this.productRepository = productRepository;
        this.supplierRepository = supplierRepository;
        this.storageService = storageService;
    }

    public List<ProductResponseDto> getPublicProducts() {
        return productRepository.findByActiveTrue().stream().map(this::toDto).toList();
    }

    public ProductResponseDto getPublicProduct(Long id) {
        Product product = productRepository.findByIdAndActiveTrue(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));
        return toDto(product);
    }

    public List<ProductResponseDto> getSupplierProducts(String email) {
        return productRepository.findBySupplierUserEmailOrderByCreatedAtDesc(email).stream().map(this::toDto).toList();
    }

    @Transactional
    public ProductResponseDto createProduct(String email, ProductRequestDto request, List<MultipartFile> images) {
        normalizeRequest(request);
        if (productRepository.existsBySku(request.getSku())) {
            throw new IllegalArgumentException("SKU already exists");
        }
        validateRequest(request);

        Supplier supplier = supplierRepository.findByUserEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Supplier profile not found"));

        Product product = new Product();
        product.setSupplier(supplier);
        applyRequest(product, request);
        applyImages(product, images, false);
        return toDto(productRepository.save(product));
    }

    @Transactional
    public ProductResponseDto updateProduct(String email, Long id, ProductRequestDto request, List<MultipartFile> images) {
        Product product = productRepository.findByIdAndSupplierUserEmail(id, email)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));

        normalizeRequest(request);
        validateRequest(request);
        applyRequest(product, request);
        applyImages(product, images, true);
        return toDto(productRepository.save(product));
    }

    @Transactional
    public ProductResponseDto updateInventory(String email, Long id, InventoryUpdateDto request) {
        Product product = productRepository.findByIdAndSupplierUserEmail(id, email)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));

        product.setStock(request.getStock());
        if (request.getLowStockThreshold() != null) {
            product.setLowStockThreshold(request.getLowStockThreshold());
        }
        if (request.getActive() != null) {
            product.setActive(request.getActive());
        }

        return toDto(productRepository.save(product));
    }

    @Transactional
    public void deleteProduct(String email, Long id) {
        Product product = productRepository.findByIdAndSupplierUserEmail(id, email)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));
        productRepository.delete(product);
    }

    private void applyRequest(Product product, ProductRequestDto request) {
        product.setName(request.getName());
        product.setBrand(request.getBrand());
        product.setCategory(request.getCategory());
        product.setCategorySlug(request.getCategorySlug());
        product.setSku(request.getSku());
        product.setShortDescription(request.getShortDescription());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setOriginalPrice(request.getOriginalPrice());
        product.setGstRate(request.getGstRate());
        product.setStock(request.getStock());
        product.setLowStockThreshold(request.getLowStockThreshold() != null ? request.getLowStockThreshold() : 5);
        product.setCondition(request.getCondition());
        product.setWarranty(request.getWarranty());
        product.setFeatured(request.isFeatured());
        product.setActive(request.isActive());
        product.setSpecifications(request.getSpecifications());
        product.setCertifications(request.getCertifications());
    }

    private void validateRequest(ProductRequestDto request) {
        if (request.getOriginalPrice().compareTo(request.getPrice()) < 0) {
            throw new IllegalArgumentException("Original price cannot be lower than selling price");
        }
        if (request.getGstRate() > 28) {
            throw new IllegalArgumentException("GST rate cannot exceed 28");
        }
        if (request.getName().trim().length() < 2) {
            throw new IllegalArgumentException("Product name is too short");
        }
        if (request.getSku().trim().length() < 3) {
            throw new IllegalArgumentException("SKU is too short");
        }
    }

    private void normalizeRequest(ProductRequestDto request) {
        request.setName(normalize(request.getName()));
        request.setBrand(normalize(request.getBrand()));
        request.setCategory(normalize(request.getCategory()));
        request.setCategorySlug(normalize(request.getCategorySlug()));
        request.setSku(normalize(request.getSku()).toUpperCase());
        request.setShortDescription(normalizeToNull(request.getShortDescription()));
        request.setDescription(normalizeToNull(request.getDescription()));
        request.setWarranty(normalize(request.getWarranty()));
        request.setSpecifications(normalizeToNull(request.getSpecifications()));
        request.setCertifications(normalizeToNull(request.getCertifications()));
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim();
    }

    private String normalizeToNull(String value) {
        String normalized = normalize(value);
        return normalized.isBlank() ? null : normalized;
    }

    private void applyImages(Product product, List<MultipartFile> images, boolean keepExistingWhenEmpty) {
        if (images == null || images.stream().allMatch(file -> file == null || file.isEmpty())) {
            if (!keepExistingWhenEmpty && product.getPrimaryImagePath() == null) {
                product.setPrimaryImagePath(null);
                product.setImagePaths("");
            }
            return;
        }

        List<String> storedPaths = new ArrayList<>();
        for (MultipartFile image : images) {
            String path = storageService.storeFile(image, "product-images");
            if (path != null) {
                storedPaths.add(path);
            }
        }

        if (!storedPaths.isEmpty()) {
            product.setPrimaryImagePath(storedPaths.get(0));
            product.setImagePaths(String.join(",", storedPaths));
        }
    }

    private ProductResponseDto toDto(Product product) {
        ProductResponseDto dto = new ProductResponseDto();
        dto.setId(product.getId());
        dto.setSupplierId(product.getSupplier().getId());
        dto.setCompanyName(product.getSupplier().getCompanyName());
        dto.setName(product.getName());
        dto.setBrand(product.getBrand());
        dto.setCategory(product.getCategory());
        dto.setCategorySlug(product.getCategorySlug());
        dto.setSku(product.getSku());
        dto.setShortDescription(product.getShortDescription());
        dto.setDescription(product.getDescription());
        dto.setPrice(product.getPrice());
        dto.setOriginalPrice(product.getOriginalPrice());
        dto.setGstRate(product.getGstRate());
        dto.setStock(product.getStock());
        dto.setLowStockThreshold(product.getLowStockThreshold());
        dto.setCondition(product.getCondition().name().toLowerCase());
        dto.setWarranty(product.getWarranty());
        dto.setFeatured(product.isFeatured());
        dto.setActive(product.isActive());
        dto.setImage(toPublicUrl(product.getPrimaryImagePath()));
        dto.setImages(splitImagePaths(product.getImagePaths()));
        dto.setSpecifications(product.getSpecifications());
        dto.setCertifications(product.getCertifications());
        dto.setCreatedAt(product.getCreatedAt());
        dto.setUpdatedAt(product.getUpdatedAt());
        return dto;
    }

    private List<String> splitImagePaths(String imagePaths) {
        if (imagePaths == null || imagePaths.isBlank()) {
            return List.of();
        }
        return Arrays.stream(imagePaths.split(",")).map(this::toPublicUrl).toList();
    }

    private String toPublicUrl(String path) {
        if (path == null || path.isBlank()) {
            return null;
        }
        return "/" + path.replace("\\", "/");
    }
}
