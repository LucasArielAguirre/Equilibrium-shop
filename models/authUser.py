import os
import bcrypt
from flask import session
from models.db import *
from dotenv import load_dotenv
load_dotenv()

def validarAdmin(email,password):
    if not email or not password:
        return False
    if email == os.getenv("EMAIL_ADMIN") and password == os.getenv("PASSWORD_ADMIN"):
        session["admin"] = {"email":email}
        return True
    return False

def validarUsuario(email,password):
    datos = get_json("usuarios")
    if not datos:
        return False   
    for key,dato in datos.items():
        if "email" in dato and dato["email"] == email and "contrasena" in dato and bcrypt.checkpw(password.encode(),dato["contrasena"].encode()) :
            session["usuario"] = {"id":key,
                                  "nombre":dato["nombre"],
                                  "img":dato["img"]}          
            return True
    return False


def emailExistente(email):
    datos = get_json("usuarios")
    if not datos:
        return False
    for dato in datos.values():
        if "email" in dato and dato["email"] == email:
            return True
    return False


def registrarUsuario(nombre,email,contrasena):
    passwordHasheada = hashedPassword(contrasena)
    datos = {'nombre':nombre,
             'email':email,
             'contrasena':passwordHasheada,
             'img':'../static/images/line-md--account.svg'}
    
    repuesta = post_json("usuarios",datos)

    return repuesta


def hashedPassword(password):
    hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    return hashed.decode('utf-8')