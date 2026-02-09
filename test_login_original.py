import requests
import json

# Test the login with the original user's credentials from the error
login_url = "http://127.0.0.1:8000/api/auth/login"
login_payload = {
    "email": "thameekashif@gmail.com",
    "password": "aga Picha 03002997300"  # This was from the original test file
}

headers = {
    "Content-Type": "application/json"
}

print("Testing login with original credentials...")
print("Email: thameekashif@gmail.com")
print("Password: aga Picha 03002997300")

response = requests.post(login_url, data=json.dumps(login_payload), headers=headers)

print(f"Status Code: {response.status_code}")

try:
    response_data = response.json()
    print(f"Response: {response_data}")
except:
    print(f"Non-JSON response: {response.text}")

if response.status_code == 200:
    print("✅ Login successful!")
elif response.status_code == 401:
    print("❌ Login failed - incorrect credentials")
    print("This is expected if the user doesn't exist yet")
elif response.status_code >= 500:
    print("❌ Internal server error - there might be a database issue")
else:
    print(f"❓ Unexpected status code: {response.status_code}")