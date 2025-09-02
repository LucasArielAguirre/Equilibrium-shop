from models.db import *

def agregar_comentario_producto(comentario,id_usuario,nombre_usuario,id_producto):
    datos = {"comentario":comentario,
             "id_producto":id_producto,
             "id_usuario":id_usuario,
             "nombre":nombre_usuario
             }
    respuesta = post_json("ProductsComentarios",datos)
    return respuesta

def eliminar_comentario_producto(id_comentario):
    if not id_comentario:
        return False
    respuesta = delete_json(f"ProductsComentarios/{id_comentario}")
    return respuesta

def editar_comentario_producto(id_producto,id_comentario,comentario,id_usuario,nombre_usuario):
    datos = {"comentario":comentario,
             "id_producto":id_producto,
             "id_usuario":id_usuario,
             "nombre":nombre_usuario
             }
    respuesta = update_json(f"productsComentarios/{id_comentario}")
    return respuesta

def obtener_comentarios_producto(id_producto):
    respuesta = get_json("ProductsComentarios")
    if not respuesta:
        return False
    comentarios_filtrados = [comentario for comentario in respuesta.values() if comentario["id_producto"] == id_producto]
    return comentarios_filtrados
