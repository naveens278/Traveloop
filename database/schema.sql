CREATE DATABASE traveloop;

USE traveloop;

-- USERS TABLE

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    profile_image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TRIPS TABLE

CREATE TABLE trips (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    trip_name VARCHAR(255) NOT NULL,
    start_date DATE,
    end_date DATE,
    description TEXT,
    cover_image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);

-- DESTINATIONS TABLE

CREATE TABLE destinations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT,
    city_name VARCHAR(100),
    country VARCHAR(100),
    arrival_date DATE,
    departure_date DATE,
    order_number INT,

    FOREIGN KEY (trip_id)
    REFERENCES trips(id)
    ON DELETE CASCADE
);

-- ACTIVITIES TABLE

CREATE TABLE activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    destination_id INT,
    activity_name VARCHAR(255),
    category VARCHAR(100),
    cost DECIMAL(10,2),
    duration VARCHAR(100),
    activity_date DATE,

    FOREIGN KEY (destination_id)
    REFERENCES destinations(id)
    ON DELETE CASCADE
);

-- BUDGET TABLE

CREATE TABLE budgets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT,
    transport_cost DECIMAL(10,2),
    hotel_cost DECIMAL(10,2),
    food_cost DECIMAL(10,2),
    activity_cost DECIMAL(10,2),
    total_cost DECIMAL(10,2),

    FOREIGN KEY (trip_id)
    REFERENCES trips(id)
    ON DELETE CASCADE
);

-- CHECKLIST TABLE

CREATE TABLE checklist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT,
    item_name VARCHAR(255),
    category VARCHAR(100),
    packed BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (trip_id)
    REFERENCES trips(id)
    ON DELETE CASCADE
);

-- NOTES TABLE

CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT,
    title VARCHAR(255),
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (trip_id)
    REFERENCES trips(id)
    ON DELETE CASCADE
);