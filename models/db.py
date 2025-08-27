import requests, os
from dotenv import load_dotenv
load_dotenv()

API_BASE_URL = os.getenv("API_BASE_URL")
# url = "https://proyectocursos-5d2fc-default-rtdb.firebaseio.com/usuarios.json"

def get_json(clave):
    get_url = f"{API_BASE_URL}/{clave}.json"
    repuesta = requests.get(get_url)
    if repuesta.status_code == 200:
        datos = repuesta.json()
        return datos
    else: 
        return False

def post_json(clave,datos):
    post_url = f"{API_BASE_URL}/{clave}.json"
    repuesta = requests.post(post_url, json=datos)
    return repuesta.status_code == 200

def update_json(clave,datos):
    update_url = f"{API_BASE_URL}/{clave}.json"
    repuesta = requests.patch(update_url,json=datos)
    return repuesta.status_code == 200

def delete_json(clave):
    delete_url = f"{API_BASE_URL}/{clave}.json"
    repuesta = requests.delete(delete_url)
    return repuesta.status_code == 200
