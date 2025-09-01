from models.db import *

def agregar_comentario(comentario,id_user,nombre_user):
    
    datos = {"comentario":comentario,
             "id_user":id_user,
             "nombre_user":nombre_user}
    resultado = post_json("comentarios",datos)
    return resultado

def eliminar_comentario(id_comentario):
    if not id_comentario:
        return False
    resultado = delete_json(f"comentarios/{id_comentario}")
    return resultado

def obtener_comentarios():
    resultado = get_json("comentarios")
    if not resultado:
        return False
    return resultado

def editar_comentario(comentario,id_comentario,id_user,nombre):
    datos = {"comentario":comentario,
             "id_user":id_user,
             "nombre_user":nombre}
    resultado = update_json(f"comentarios/{id_comentario}",datos)
    return resultado