
const setupDatabase = (db) => {
  const tables = [
    {
      name: 'users',
      query: `
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          profile_image VARCHAR(255) DEFAULT '',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `
    },
    {
      name: 'trips',
      query: `
        CREATE TABLE IF NOT EXISTS trips (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT,
          trip_name VARCHAR(255) NOT NULL,
          start_date DATE,
          end_date DATE,
          description TEXT,
          cover_image VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `
    },
    {
      name: 'destinations',
      query: `
        CREATE TABLE IF NOT EXISTS destinations (
          id INT AUTO_INCREMENT PRIMARY KEY,
          trip_id INT,
          city_name VARCHAR(100),
          country VARCHAR(100),
          arrival_date DATE,
          departure_date DATE,
          order_number INT,
          FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
        )
      `
    },
    {
      name: 'activities',
      query: `
        CREATE TABLE IF NOT EXISTS activities (
          id INT AUTO_INCREMENT PRIMARY KEY,
          destination_id INT,
          activity_name VARCHAR(255),
          category VARCHAR(100),
          cost DECIMAL(10,2),
          duration VARCHAR(100),
          activity_date DATE,
          FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE
        )
      `
    },
    {
      name: 'budgets',
      query: `
        CREATE TABLE IF NOT EXISTS budgets (
          id INT AUTO_INCREMENT PRIMARY KEY,
          trip_id INT,
          category VARCHAR(100),
          item_name VARCHAR(255),
          amount DECIMAL(10,2),
          FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
        )
      `
    },
    {
      name: 'checklist',
      query: `
        CREATE TABLE IF NOT EXISTS checklist (
          id INT AUTO_INCREMENT PRIMARY KEY,
          trip_id INT,
          item_name VARCHAR(255),
          category VARCHAR(100),
          is_packed BOOLEAN DEFAULT FALSE,
          FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
        )
      `
    },
    {
      name: 'notes',
      query: `
        CREATE TABLE IF NOT EXISTS notes (
          id INT AUTO_INCREMENT PRIMARY KEY,
          trip_id INT,
          note_text TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
        )
      `
    }
  ];

  tables.forEach(table => {
    db.query(table.query, (err) => {
      if (err) {
        console.error(`Error creating ${table.name} table:`, err);
      } else {
        console.log(`${table.name.charAt(0).toUpperCase() + table.name.slice(1)} table ensured.`);
        
        // Special Case: Ensure default user exists for trips with ID 1
        if (table.name === 'users') {
          db.query('INSERT IGNORE INTO users (id, name, email, password) VALUES (1, "Mr. Traveller", "default@traveloop.com", "bypass")', (errUser) => {
            if (errUser) console.error("Error creating default user:", errUser);
          });
        }
      }
    });
  });
};

module.exports = setupDatabase;
