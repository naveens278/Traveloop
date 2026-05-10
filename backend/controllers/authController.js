const db = require('../config/db')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';

  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(401).json({ message: 'User Not Found' });
    }

    try {
      const user = result[0];
      
      if (!user.password) {
        return res.status(401).json({ message: 'Invalid authentication method' });
      }

      const validPassword = await bcrypt.compare(password, user.password);

      if (!validPassword) {
        return res.status(401).json({ message: 'Invalid Password' });
      }

      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET || 'traveloopsecret',
        { expiresIn: '1d' }
      );

      res.json({ token });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: 'Server error during login' });
    }
  });
};


exports.googleLogin = async (req, res) => {
  const { email, name, picture } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  const sqlCheck = 'SELECT * FROM users WHERE email = ?';
  db.query(sqlCheck, [email], async (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });

    try {
      if (result.length === 0) {
        // Create new user for google login
        const dummyPassword = await bcrypt.hash('GOOGLE_AUTH_' + Date.now(), 10);
        const sqlInsert = 'INSERT INTO users (name, email, password, profile_image) VALUES (?, ?, ?, ?)';
        
        db.query(sqlInsert, [name || 'Google User', email, dummyPassword, picture || ''], (errInsert, resultInsert) => {
          if (errInsert) return res.status(500).json({ message: 'Database insert error' });
          
          const token = jwt.sign({ id: resultInsert.insertId }, process.env.JWT_SECRET || 'traveloopsecret', { expiresIn: '1d' });
          return res.json({ token });
        });
      } else {
        // User exists
        const user = result[0];
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'traveloopsecret', { expiresIn: '1d' });
        return res.json({ token });
      }
    } catch (error) {
      console.error("Google Login error:", error);
      res.status(500).json({ message: 'Server error during google login' });
    }
  });
};

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  console.log('Register request body:', req.body);


  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' })
  }

  const sqlCheck = 'SELECT * FROM users WHERE email = ?'
  
  db.query(sqlCheck, [email], async (err, result) => {
    if (err) {
      console.error("Database Select Error: ", err);
      return res.status(500).json({ message: err.sqlMessage || 'Database select error' })
    }

    if (result.length > 0) {
      return res.status(400).json({ message: 'User already exists' })
    }

    try {
      const hashedPassword = await bcrypt.hash(password, 10)
      const sqlInsert = 'INSERT INTO users (name, email, password, profile_image) VALUES (?, ?, ?, ?)'
      
      db.query(sqlInsert, [name, email, hashedPassword, ''], (errInsert, resultInsert) => {
        if (errInsert) {
          console.error("Database Insert Error: ", errInsert);
          return res.status(500).json({ message: errInsert.sqlMessage || 'Database insertion error' })
        }
        
        const token = jwt.sign(
          { id: resultInsert.insertId },
          process.env.JWT_SECRET || 'traveloopsecret',
          { expiresIn: '1d' }
        )
        
        res.status(201).json({ token, message: 'Account created successfully' })
      })
    } catch (hashError) {
      res.status(500).json({ message: 'Error securing password' })
    }
  })
}