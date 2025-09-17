Backend: 

database.py file: Running the MQTT client and receiving incoming data from three topics. 
Simultaneously, data is stored in a database "sensor_data.db", from which the server fetches it.

server.js file: A Node.js backend server built with Express, connects to an SQLite database from above.
It exposes three API endpoints: 
    /api/temperature → returns the latest temperature data (variable_type = 'temperatura').
    /api/humidity → returns the latest humidity data (variable_type = 'vlaga').
    /api/pressure → returns the latest pressure data (variable_type = 'pritisak').
It queries the sensor_data.db table for rows where variable_type matches one of the three. 
It responds with the data as a JSON array