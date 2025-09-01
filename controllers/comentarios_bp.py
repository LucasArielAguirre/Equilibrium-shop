from flask import Flask,redirect,request,Blueprint, session,jsonify
from models.comentarios import *

comentario_bp = Blueprint("comentarios",__name__)

@comentario_bp.route("/agregarComentario", methods=["POST"])
def agregarComentario():
    if "usuario" not in session:
        return redirect("/")
    
    if request.method == "POST":
        usuario = session.get("usuario")
        comentario = request.form.get("comentario")
        respuesta = agregar_comentario(comentario,usuario["id"],usuario["nombre"])
        return respuesta

@comentario_bp.route("/eliminarComentario/<id_comentario>")
def eliminarComentario(id_comentario):
    respuesta = eliminar_comentario(id_comentario)  
    return respuesta

@comentario_bp.route("/obtenerComentarios")  
def obtenerComentarios():
    respuesta = obtener_comentarios()
    if respuesta == False:
        return False
    return jsonify({"comentarios":respuesta})

@comentario_bp.route("/editarComentario/<id_comentario>", methods=["POST"])
def editarComentario(id_comentario):
    if request.method == "POST":
        usuario = session.get("usuario")
        comentario = request.form.get("comentario")
        respuesta = editar_comentario(id_comentario,comentario,usuario["id"],usuario["nombre"])
        return respuesta