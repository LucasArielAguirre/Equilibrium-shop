from flask import flash,url_for,redirect,request,Blueprint, session,jsonify,render_template
from models.products_comentary import *

products_comentary_bp = Blueprint("products_comentary",__name__)

@products_comentary_bp.route("/agregarComentarioProducto/<id_producto>", methods=["POST"])
def agregarComentario(id_producto):
    if "usuario" not in session:
        flash("Debes iniciar sesión para acceder a esta página")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        usuario = session.get("usuario")
        comentario = request.form.get("comentario")
               
        respuesta = agregar_comentario_producto(comentario, usuario["id"], usuario["nombre"], id_producto)
        if respuesta:
            flash("Comentario agregado correctamente")
            return redirect(url_for("routes.productos", id=id_producto))    
        else:
            flash("El comentario no se pudo agregar")
            return redirect(url_for("routes.productos", id=id_producto))

@products_comentary_bp.route("/eliminarComentarioProducto/<id_comentario>")
def eliminarComentario(id_comentario):
    respuesta = eliminar_comentario_producto(id_comentario)  
    return redirect(url_for("routes.productos"))
    	

@products_comentary_bp.route("/editarComentarioProducto/<id_comentario>/<id_producto>", methods=["POST","GET"])
def editarComentario(id_comentario,id_producto):
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        usuario = session.get("usuario")
        comentario = request.form.get("comentario",)
        respuesta = editar_comentario_producto(id_producto,id_comentario,comentario,usuario["id"],usuario["nombre"])
        if respuesta:
            flash("comentario editado correctamente")
            return redirect(url_for("routes.productos"))
        else:
            flash("el comentario no se pudo editar")
            return redirect(url_for("routes.productos"))
        
    return render_template("editarComentario.html",id_comentario = id_comentario, id_producto = id_producto)

@products_comentary_bp.route("/obtenerComentariosProducto/<id_producto>")  
def obtenerComentarios(id_producto):
    comentarios = obtener_comentarios_producto(id_producto)     

    return jsonify({"comentarios": comentarios})
