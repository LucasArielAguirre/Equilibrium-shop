from models.db import *

def agregar_products(img,nombre,marca,precio,talles,subClase,cantidad,genero):
    datos = {"img":img,
                "nombre":nombre,
                 "marca":marca,
                 "precio":precio,
                 "talles":talles,
                 "sub-clase":subClase,
                 "cantidad":cantidad,
                 "genero":genero}
    respuesta = post_json("productos", datos)
    
def borrar_products(id):
    if not id:
        return False
    respuesta = delete_json(f"productos/{id}")
    return respuesta

def editar_Products(id,img,nombre,marca,subClase,precio,talles,cantidad,genero):
    datos = {"img":img,
                 "nombre":nombre,
                 "marca":marca,
                 "precio":precio,
                 "talles":talles,
                 "sub-clase":subClase,
                 "cantidad":cantidad,
                 "genero":genero}
    respuesta = update_json(f"productos/{id}", datos)
    return respuesta 

def pedir_products():
    datos = get_json("productos")
    if not datos:
        return False
    productos = {key: {"id": key, **value} for key, value in datos.items()}
    return productos

def ver_products(id):
    datos = get_json(f"productos/{id}")
    if not datos:
        return False
    datos["id"] = id
    return datos