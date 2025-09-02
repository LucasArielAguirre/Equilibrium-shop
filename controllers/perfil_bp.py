from flask import flash, jsonify,render_template, redirect, request, Blueprint, session, url_for
from models.perfil import *

perfil_bp = Blueprint("perfil", __name__)


@perfil_bp.route("/editarPerfil", methods=["POST", "GET"])
def editarPerfil():
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        imagen = request.form.get("img")
        nombre = request.form.get("nombre")
        email = request.form.get("email")
        password = request.form.get("password")
        
        respuesta = editar_perfil(session["usuario"]["id"],imagen, nombre, email, password)
        if respuesta:
            flash("su perfil se actualizo correctamente")
            return redirect(url_for("perfil.editarPerfil"))
        else:
            flash("ocurrio un error al actualizar su perfil")
            return redirect(url_for("perfil.editarPerfil"))
    datos = obtener_datos_usuario()
    return render_template("editarPerfil.html", usuario = datos)
        
@perfil_bp.route("/datosUser")
def datosUser():
    datos = datos_user()
    return jsonify({"usuario": datos})

@perfil_bp.route("/cerrar_sesion")
def cerrar_sesion():
    session.clear()
    return redirect(url_for("auth.login")) 

@perfil_bp.route("/perfil", methods=["GET", "POST"])
def perfil():
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    datos = obtener_datos_usuario()
    if not datos: 
        flash("No se pudieron obtener los datos del usuario")
        return redirect(url_for("auth.login"))
    return render_template("perfil.html", usuario=datos)