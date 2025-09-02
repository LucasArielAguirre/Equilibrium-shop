from flask import session
from models.db import *
from models.authUser import hashedPassword

def editar_perfil(id,imagen,nombre, email, password):
    datos = {"img": imagen,
             "nombre": nombre, 
             "email": email, 
             "password": hashedPassword(password)}
    if "usuario" in session:
        session["usuario"]["nombre"] = nombre
        session["usuario"]["img"] = imagen

    respuesta = update_json(f"usuarios/{id}", datos)
    return respuesta

def obtener_datos_usuario():
    if "usuario" in session:
        datos = get_json(f"usuarios/{session['usuario']['id']}")
        return datos
    return False

def datos_user():
    if "usuario" in session:
        datos = {"img": session["usuario"].get("img"),
                 "nombre": session["usuario"].get("nombre"),
                 "id": session["usuario"].get("id")}
        return datos