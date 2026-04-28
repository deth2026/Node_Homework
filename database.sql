-- Create database
CREATE DATABASE IF NOT EXISTS node;

-- Use database
USE node;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);
