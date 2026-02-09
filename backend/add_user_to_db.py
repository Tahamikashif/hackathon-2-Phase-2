from utils.password_utils import get_password_hash
import sqlite3
import json
from datetime import datetime
import uuid

# Connect to the SQLite database
conn = sqlite3.connect('./todo_test.db')
cursor = conn.cursor()

# Create the users table if it doesn't exist
cursor.execute('''
CREATE TABLE IF NOT EXISTS user (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT,
    updated_at TEXT
)
''')

# Delete existing user
email = "thameekashif@gmail.com"
cursor.execute("DELETE FROM user WHERE email=?", (email,))


# Hash the password using the same function as the backend
password = "aga Picha 03002997300"
hashed_password = get_password_hash(password)

# Insert the user
user_id = str(uuid.uuid4())
now = datetime.utcnow().isoformat()


try:
    cursor.execute('''
    INSERT INTO user (id, email, password_hash, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
    ''', (user_id, email, hashed_password, now, now))
    
    conn.commit()
    print(f"User {email} created successfully with ID: {user_id}")
except sqlite3.IntegrityError:
    print(f"User with email {email} already exists.")

conn.close()

print("User has been added to the database. Now you should be able to login with the credentials:")
print(f"Email: {email}")
print(f"Password: aga Picha 03002997300")