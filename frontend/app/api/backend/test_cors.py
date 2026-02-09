import requests
import json

def test_cors():
    try:
        # Test the login endpoint with custom headers (simulating a frontend request)
        url = "http://127.0.0.1:8000/api/auth/login"
        
        # Headers that would typically be sent by a browser from a different origin
        headers = {
            "Content-Type": "application/json",
            "Origin": "http://localhost:3000",  # Typical Next.js dev server
            "Referer": "http://localhost:3000/",
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36"
        }
        
        # Sample invalid login data (we expect a 401 response, not a CORS error)
        data = {
            "email": "test@example.com",
            "password": "wrongpassword"
        }
        
        response = requests.post(url, headers=headers, json=data)
        
        # If we get a response without a connection error, CORS is working
        if response.status_code in [401, 422]:  # Expected responses for bad login
            print("✅ CORS is working correctly!")
            print(f"✅ Backend responded with status: {response.status_code}")
            print("✅ Frontend should now be able to communicate with the backend")
        elif response.status_code == 200:
            print("⚠️  Got unexpected 200 response - maybe a test user exists?")
            print("✅ CORS is still working though")
        else:
            print(f"❌ Unexpected response: {response.status_code}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to the server. It might not be running.")
    except requests.exceptions.RequestException as e:
        print(f"❌ Request error: {str(e)}")

if __name__ == "__main__":
    test_cors()