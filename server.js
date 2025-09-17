const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());

app.get('/api/temperature', (req, res) => {
  fetchSensorData('temperatura', res);
});

app.get('/api/humidity', (req, res) => {
  fetchSensorData('vlaga', res);
});

app.get('/api/pressure', (req, res) => {
  fetchSensorData('pritisak', res);
});

function fetchSensorData(variableType, res) {
  const db = new sqlite3.Database('sensor_data.db');

  db.all(`SELECT timestamp, value FROM sensor_data WHERE variable_type = ? ORDER BY timestamp DESC LIMIT 30`, [variableType], (err, rows) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error retrieving data from the database');
    } else {
      const data = rows.map((row) => ({ timestamp: row.timestamp, value: row.value }));
      res.json(data.reverse());
    }
  });

  db.close();
}


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

