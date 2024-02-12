import requests

# Credentials for Login
workspace = "orbita"
email = "automacao@raceland-sa.com"
password = "Raceland2015!"

# Parameters for Workspace API
path = "f/orbita/dev_pacotes"
summary = "Dev Pacotes"

# Read the javascript file's contents
with open('app.iife.js', 'r') as f:
    value = f.read()

# Login API
LOGIN_API = "https://orbita-datasync.raceland-sa.com/api/auth/login"

# Workspace API
API_URL = f"https://orbita-datasync.raceland-sa.com/api/w/{workspace}/raw_apps/update/{path}"

# Login and retrieve the auth token
response = requests.post(
    LOGIN_API,
    headers={'Content-Type': 'application/json'},
    json={"email": email, "password": password}
)
AUTH_TOKEN = response.text
# print(AUTH_TOKEN)
# Check if AUTH_TOKEN is valid
if AUTH_TOKEN is None:
    print("Failed to retrieve the Auth token. Exiting.")
    exit(1)

# Check for empty parameters
if not path or not summary:
    print("Usage: <path> <summary>")
    exit(1)

# Update the app
response = requests.post(
    API_URL,
    headers={
        'Authorization': f'Bearer {AUTH_TOKEN}',
        'Content-Type': 'application/json'
    },
    json={
        "path": path,
        "summary": summary,
        "value": value
    }
)

print(response.text)
