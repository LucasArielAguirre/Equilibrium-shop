from flask import flash,url_for,redirect,request,Blueprint, session,jsonify
from models.comentarios import *

comentario_bp = Blueprint("comentarios",__name__)

@comentario_bp.route("/agregarComentario", methods=["POST"])
def agregarComentario():
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        usuario = session.get("usuario")
        comentario = request.form.get("comentario")
        respuesta = agregar_comentario(comentario,usuario["id"],usuario["nombre"])
        if respuesta:
            return redirect(url_for("routes.contactos"))    
        else:
            flash("el comentario no se pudo agregar")
            return redirect(url_for("routes.contactos"))

@comentario_bp.route("/eliminarComentario/<id_comentario>")
def eliminarComentario(id_comentario):
    respuesta = eliminar_comentario(id_comentario)  
    return respuesta

@comentario_bp.route("/obtenerComentarios")  
def obtenerComentarios():
    respuesta = obtener_comentarios()
    usuario = session.get("usuario")
    if respuesta == False:
        return jsonify({
            "comentarios": [],
            "id_usuario_actual": usuario["id"] if usuario else None
        })
    return jsonify({
        "comentarios": respuesta,
        "id_usuario_actual": usuario["id"] if usuario else None
    })

@comentario_bp.route("/editarComentario/<id_comentario>", methods=["POST"])
def editarComentario(id_comentario):
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        usuario = session.get("usuario")
        comentario = request.form.get("comentario")
        respuesta = editar_comentario(id_comentario,comentario,usuario["id"],usuario["nombre"])
        if respuesta:
            flash("comentario editado correctamente")
            return redirect(url_for("routes.contactos"))
        else:
            flash("el comentario no se pudo editar")
            return redirect(url_for("routes.contactos"))
