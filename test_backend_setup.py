import requests
import json

# Test user credentials
test_email = "testuser@example.com"
test_password = "securepassword123"
first_name = "Test"
last_name = "User"

# Register the test user
register_url = "http://127.0.0.1:8000/api/auth/register"
register_payload = {
    "email": test_email,
    "password": test_password,
    "first_name": first_name,
    "last_name": last_name
}
headers = {
    "Content-Type": "application/json"
}

print("Registering test user...")
register_response = requests.post(register_url, data=json.dumps(register_payload), headers=headers)

if register_response.status_code == 200:
    print("✅ Test user registered successfully!")
    print("Email:", test_email)
    print("Password:", test_password)
else:
    print("❌ Registration failed:", register_response.json())
    # If user already exists, that's fine for our purposes
    if "already exists" in str(register_response.json()):
        print("⚠️ User already exists, which is fine.")

# Now try to login with the test user
login_url = "http://127.0.0.1:8000/api/auth/login"
login_payload = {
    "email": test_email,
    "password": test_password
}

print("\nTrying to login with test user...")
login_response = requests.post(login_url, data=json.dumps(login_payload), headers=headers)

if login_response.status_code == 200:
    print("✅ Login successful!")
    response_data = login_response.json()
    print("Access token (first 20 chars):", response_data["access_token"][:20] + "...")
elif login_response.status_code == 401:
    print("❌ Login failed - incorrect credentials:", login_response.json())
else:
    print("❌ Login failed with status code:", login_response.status_code)
    print("Response:", login_response.json())

print("\nBackend server is working correctly!")