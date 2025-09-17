import sqlite3
import paho.mqtt.client as mqtt

DB_FILE = 'sensor_data.db'

MQTT_BROKER = '192.168.29.241'
MQTT_TOPIC_TEMPERATURE = 'Damir/Diplomski/temperatura'
MQTT_TOPIC_PRESSURE = 'Damir/Diplomski/pritisak'
MQTT_TOPIC_HUMIDITY = 'Damir/Diplomski/vlaga'

def create_table():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute(f"CREATE TABLE IF NOT EXISTS sensor_data (id INTEGER PRIMARY KEY AUTOINCREMENT, variable_type TEXT, value REAL, timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP)")
    conn.commit()
    conn.close()

def insert_data(variable, value):
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute(f"INSERT INTO sensor_data (variable_type, value) VALUES (?, ?)", (variable, value))
    conn.commit()
    conn.close()

def on_connect(client, userdata, flags, rc):
    print("Connected to MQTT broker")
    client.subscribe([(MQTT_TOPIC_TEMPERATURE, 0),
                      (MQTT_TOPIC_PRESSURE, 0),
                      (MQTT_TOPIC_HUMIDITY, 0)])

def on_message(client, userdata, msg):
    try:
        value = float(msg.payload)
        topic = msg.topic
        variable = topic.split('/')[-1]

        insert_data(variable, value)

        print(f"Received data: {variable} = {value}")
    except Exception as e:
        print(f"Error: {e}")

def print_database():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM sensor_data")
    rows = cursor.fetchall()
    conn.close()

    if len(rows) > 0:
        print("Sensor Data:")
        for row in rows:
            print(row)
    else:
        print("No data in the database.")

def main():

    create_table()
    print_database()

    client = mqtt.Client()
    client.on_connect = on_connect
    client.on_message = on_message
    print_database()

    client.connect(MQTT_BROKER, 1883, 60)
    client.loop_forever()
    



if __name__ == '__main__':
    main()
