from flask import Flask, render_template, redirect, request, Blueprint, session
from models.db import *
from models.authUser import hashedPassword
perfil_bp = Blueprint("perfil", __name__)

@perfil_bp.route("/perfil/editar", methods=["POST", "GET"])
def editarPerfil():
    if "usuario" not in session:
        return redirect("/login")
    
    if request.method == "POST":
        nombre = request.form.get("nombre")
        email = request.form.get("email")
        password = request.form.get("password")

        datos_a_actualizar = {}
        if nombre:
            datos_a_actualizar["nombre"] = nombre
        if email:
            datos_a_actualizar["email"] = email
        if password:
            datos_a_actualizar["contrasena"] = hashedPassword(password)

        if "usuario" in session:
            update_json(f"usuarios/{session['usuario']['id']}", datos_a_actualizar)

        return redirect("/perfil/editar")
    return render_template("editarPerfil.html")

@perfil_bp.route("/datosUser")
def datosUser():
    pass

@perfil_bp.route("/perfil/cerrar_sesion")
def cerrar_sesion():
    session.clear()
    return redirect("/") 