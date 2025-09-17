import random
import sqlite3
import time

# Connect to the database
conn = sqlite3.connect('random_numbers.db')
c = conn.cursor()
DB_FILE = 'random_numbers.db'

# Create a table for random numbers
c.execute('''CREATE TABLE IF NOT EXISTS random_numbers
             (id INTEGER PRIMARY KEY AUTOINCREMENT,
              number INTEGER,
              timestamp TIMESTAMP)''')

def print_database():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM random_numbers")
    rows = cursor.fetchall()
    conn.close()

    if len(rows) > 0:
        print("Numbers:")
        for row in rows:
            print(row)
    else:
        print("No data in the database.")

while True:
    # Generate a random number from 1 to 10
    number = random.randint(1, 10)

    # Get the current timestamp
    timestamp = time.strftime('%Y-%m-%d %H:%M:%S')

    # Insert the number and timestamp into the database
    c.execute("INSERT INTO random_numbers (number, timestamp) VALUES (?, ?)", (number, timestamp))
    conn.commit()

    # Print the updated database
    print_database()

    # Wait for 1 second
    time.sleep(3)

# Close the database connection
conn.close()
