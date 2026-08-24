CREATE DATABASE IF NOT EXISTS workfolk CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE workfolk;
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(190) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS jobs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(160) NOT NULL,
    company VARCHAR(120) NOT NULL,
    location VARCHAR(120) NOT NULL,
    type VARCHAR(40) NOT NULL,
    category VARCHAR(60) NOT NULL,
    salary VARCHAR(80),
    description TEXT NOT NULL,
    logo VARCHAR(8) NOT NULL,
    color VARCHAR(16) NOT NULL,
    posted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO jobs (
        title,
        company,
        location,
        type,
        category,
        salary,
        description,
        logo,
        color
    )
VALUES (
        'Senior Product Designer',
        'Northstar Labs',
        'Remote · US',
        'Full-time',
        'Design',
        '$145k – $175k',
        'Shape calm, useful tools for people doing their best work.',
        'N',
        '#f2b8a2'
    ),
    (
        'Frontend Engineer',
        'Fieldnote',
        'Brooklyn, NY',
        'Full-time',
        'Engineering',
        '$130k – $160k',
        'Build fast, accessible interfaces for a new generation of independent businesses.',
        'F',
        '#c5d8cf'
    ),
    (
        'Content Marketing Lead',
        'Common Thread',
        'Austin, TX',
        'Full-time',
        'Marketing',
        '$105k – $125k',
        'Give a thoughtful brand a sharper voice through stories and campaigns.',
        'C',
        '#d9c6a4'
    );