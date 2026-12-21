
import requests
import getpass

# 1. Get JWT token
token_url = "http://127.0.0.1:8000/api/token/"

username = input("Enter username: ")
password = getpass.getpass("Enter password: ")

login_data = {
    "username": username,
    "password": password
}

token_res = requests.post(token_url, json=login_data)

print("TOKEN STATUS:", token_res.status_code)
print("TOKEN RESPONSE:", token_res.json())

if token_res.status_code == 200:
    access_token = token_res.json()["access"]

    # 2. Access protected API
    headers = {
        "Authorization": f"Bearer {access_token}"
    }

    emp_url = "http://127.0.0.1:8000/api/employees/"
    emp_res = requests.get(emp_url, headers=headers)

    print("EMP STATUS:", emp_res.status_code)
    print("EMP RESPONSE:", emp_res.json())
else:
    print("Login failed. Please check your credentials.")
