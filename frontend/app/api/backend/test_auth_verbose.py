import requests
import json

def test_registration_and_login():
    base_url = "http://127.0.0.1:8000/api"
    
    # Test user credentials
    test_user = {
        "email": "testuser@example.com",
        "password": "testpassword123"
    }
    
    print("Testing registration...")
    # Try to register a test user
    try:
        response = requests.post(f"{base_url}/auth/register", json=test_user)
        print(f"Registration response status: {response.status_code}")
        print(f"Registration response headers: {dict(response.headers)}")
        print(f"Registration response body: {response.text}")
        
        if response.status_code == 200:
            print("✅ Registration successful!")
            result = response.json()
            print(f"Access token: {result.get('access_token', 'Not provided')[:20]}...")
        elif response.status_code == 409:
            print("ℹ️  User already exists, continuing to login test...")
        else:
            print(f"❌ Registration failed with status {response.status_code}")
    except Exception as e:
        print(f"❌ Registration error: {str(e)}")
    
    print("\nTesting login...")
    # Try to login with the test user
    try:
        response = requests.post(f"{base_url}/auth/login", json=test_user)
        print(f"Login response status: {response.status_code}")
        print(f"Login response headers: {dict(response.headers)}")
        print(f"Login response body: {response.text}")
        
        if response.status_code == 200:
            print("✅ Login successful!")
            result = response.json()
            print(f"Access token: {result.get('access_token', 'Not provided')[:20]}...")
        elif response.status_code == 401:
            print("❌ Login failed - incorrect email or password")
            print(f"Response: {response.json()}")
        else:
            print(f"❌ Login failed with status {response.status_code}")
    except Exception as e:
        print(f"❌ Login error: {str(e)}")

if __name__ == "__main__":
    test_registration_and_login()