import requests
import sys

def test_server():
    try:
        # Test the root endpoint
        response = requests.get("http://127.0.0.1:8000/docs")
        if response.status_code == 200:
            print("✅ Server is running and accessible at http://127.0.0.1:8000")
            print("✅ You can view the API documentation at http://127.0.0.1:8000/docs")
        else:
            print(f"❌ Server responded with status code: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to the server. It might not be running or accessible.")
        print("   Check if the server is running with: ps aux | grep uvicorn")
    except Exception as e:
        print(f"❌ Error testing server: {str(e)}")

if __name__ == "__main__":
    test_server()