// server.js
const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(cors());
const port = 3001;


// SQL Serveri ühenduse konfiguratsioon

require('dotenv').config();

const sqlConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_CERT === 'true'
  }

};

// Ühenda SQL Serveriga üks kord
let pool;
sql.connect(sqlConfig)
  .then(p => {
    pool = p;
    console.log('SQL Server ühendatud');

    app.listen(port, () => {
      console.log(' Server töötab: http://localhost:${port}');
    });
  })
  .catch(err => {
    console.error(' SQL ühenduse viga:', err);
  });




app.get('/api/test', (req, res) => {
  res.json({ message: 'Server töötab!!!' });
});

app.get('/', (req, res) => {
  res.send('Tere tulemast API juurde!');
});

// API: töötajate nimekiri
app.get('/api/employees', async (req, res) => {
  try {
    await sql.connect(sqlConfig);
    const result = await sql.query('SELECT * FROM employees');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.get('/api/contracts', async (req, res) => {
  try {
    await sql.connect(sqlConfig);
    const result = await sql.query('SELECT * FROM contract_view');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.get('/api/positions', async (req, res) => {
  try {
    await sql.connect(sqlConfig);
    const result = await sql.query('SELECT * FROM positions');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.get('/api/contract/:employeeId', async (req, res) => {
 try{
    await sql.connect(sqlConfig);
    const { employeeId } = req.params;
    const result = await sql.query('SELECT TOP 1 * FROM contracts WHERE employee_Id = $employeeId');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.get('/api/employee/:employeeId', async (req, res) => {
  try {
    const result = await pool
      .request()
      .input('employeeId', sql.VarChar, req.params.employeeId)
      .query('SELECT TOP 1 * FROM employees WHERE employee_Id = @employeeId');
    res.json(result.recordset[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

/*
app.get('/api/employee/:employeeId', async (req, res) => {
  try {
    await sql.connect(sqlConfig);
    const { employeeId } = req.params;
    const result = await sql.query('SELECT * FROM employees WHERE employeeId = $employeeId');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});
*/
/*
// API: lepingud töötaja ID järgi
app.get('/api/contracts/:employeeId', async (req, res) => {
  try {
    await sql.connect(config);
    const { employeeId } = req.params;
    const result = await sql.query(`
      SELECT * FROM Contracts WHERE EmployeeID = '${employeeId}'
    `);
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});
*/


app.listen(port, () => {
  console.log('API running at http://localhost:${port}');
});




