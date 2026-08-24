package com.workfolk.portal.job;

import jakarta.validation.constraints.NotBlank;

public record JobRequest(
        @NotBlank String title,
        @NotBlank String company,
        @NotBlank String location,
        @NotBlank String type,
        @NotBlank String category,
        String salary,
        @NotBlank String description,
        @NotBlank String logo,
        @NotBlank String color) {
    public void applyTo(Job job) {
        job.setTitle(title);
        job.setCompany(company);
        job.setLocation(location);
        job.setType(type);
        job.setCategory(category);
        job.setSalary(salary);
        job.setDescription(description);
        job.setLogo(logo);
        job.setColor(color);
    }
}