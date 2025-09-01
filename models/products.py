from models.db import *

def agregar_products(img,marca,precio,talles,subClase,cantidad):
    datos = {"img":img,
                 "marca":marca,
                 "precio":precio,
                 "talles":talles,
                 "sub-clase":subClase,
                 "cantidad":cantidad}
    respuesta = post_json("productos", datos)
    
def borrar_products(id):
    if not id:
        return False
    respuesta = delete_json(f"productos/{id}")
    return respuesta

def editar_Products(id,img,marca,subClase,precio,talles,cantidad):
    datos = {"img":img,
                 "marca":marca,
                 "precio":precio,
                 "talles":talles,
                 "sub-clase":subClase,
                 "cantidad":cantidad}
    respuesta = update_json(f"productos/{id}", datos)
    return respuesta 

def pedir_products():
    datos = get_json("productos")
    if not datos:
        return False
    return datos