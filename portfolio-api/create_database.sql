-- Create database
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(255) DEFAULT NULL,
    demo_url VARCHAR(255) DEFAULT NULL,
    github_url VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data
INSERT INTO projects (title, description, image, demo_url, github_url) VALUES
('Portfolio Website', 'A modern responsive portfolio website built with Angular and PHP backend.', 'https://via.placeholder.com/300x200?text=Portfolio', 'https://demo.example.com', 'https://github.com/krishpaul/portfolio'),
('Task Management App', 'A full-stack task management application with real-time updates.', 'https://via.placeholder.com/300x200?text=Task+App', 'https://task-demo.example.com', 'https://github.com/krishpaul/task-manager'),
('E-commerce Platform', 'Complete e-commerce solution with payment integration.', 'https://via.placeholder.com/300x200?text=E-commerce', 'https://shop-demo.example.com', 'https://github.com/krishpaul/ecommerce');

-- Verify data
SELECT * FROM projects;