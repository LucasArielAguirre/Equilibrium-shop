from flask import Flask,redirect,request,render_template,flash,url_for,session,Blueprint
from models.authUser import *
auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/", methods=["POST","GET"])
def login():
    if request.method == "POST":
        email = request.form.get("email",)
        password = request.form.get("password",)

        if validarUsuario(email, password):
            resultado = solicitarCategoria(email)
            if resultado == "profesor":
                return render_template("index.html")
            elif resultado == "alumno":
                return redirect(url_for("user.index"))
            else:
                flash("tuvimos problema al iniciar sesión")
                return redirect(url_for("auth.login"))
            
        flash("correo o contraseña incorrectos")
        return redirect(url_for("auth.login"))
        
    return render_template("auth/ogin.html")


@auth_bp.route("/registro", methods=["POST","GET"])
def register():
    if request.method == "POST":
        nombre = request.form.get("name",)
        apellido = request.form.get("lastName",)
        email = request.form.get("email",)
        password = request.form.get("password",)
        categoria = request.form.get("category",)

        if emailExistente(email):
            flash("este email ya esta siendo utilizado")
            return redirect(url_for("auth.register"))
        
        if registrarUsuario(nombre,apellido,email,password,categoria):
            return redirect(url_for("auth.login"))
        else:
            flash("no se pudo registrar correctamente")
            return redirect(url_for("auth.register"))
    return render_template("auth/registro.html")