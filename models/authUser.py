from flask import session
from models.db import *
import bcrypt

def validarUsuario(email,password):
    datos = get_json("usuarios")
    if not datos:
        return False    
    for key,dato in datos.items():
        if "email" in dato and dato["email"] == email and "contrasena" in dato and bcrypt.checkpw(password.encode(),dato["contrasena"].encode()) :
            session["usuario"] = {"id":key,
                                  "nombre":dato["nombre"],
                                  "apellido":dato["apellido"],
                                  "imagen":dato["img"]}          
            return True
    return False


def solicitarCategoria(email):
    datos = get_json("usuarios")
    if not datos:
        return False
    for dato in datos.values():
        if dato.get("email") == email:
            return dato.get("categoria", False)
    return False


def emailExistente(email):
    datos = get_json("usuarios")
    if not datos:
        return True
    for dato in datos.values():
        if "email" in dato and dato["email"] == email:
            return True
    return False


def registrarUsuario(nombre,apellido,email,contrasena,categoria):
    passwordHasheada = hashedPassword(contrasena)
    datos = {'nombre':nombre,
             'apellido':apellido,
             'email':email,
             'contrasena':passwordHasheada,
             'categoria':categoria,
             'img':'../static/img/line-md--account.svg'}
    
    repuesta = post_json("usuarios",datos)

    return repuesta


def hashedPassword(password):
    hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    return hashed.decode('utf-8')


