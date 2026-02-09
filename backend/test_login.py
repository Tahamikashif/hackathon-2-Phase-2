
import requests
import json

url = "http://127.0.0.1:8000/api/auth/login"
payload = {
    "email": "thameekashif@gmail.com",
    "password": "aga Picha 03002997300"
}
headers = {
    "Content-Type": "application/json"
}

response = requests.post(url, data=json.dumps(payload), headers=headers)

print(response.status_code)
print(response.json())
