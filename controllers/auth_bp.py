from flask import redirect,request,render_template,flash,url_for,session,Blueprint
from models.authUser import *


auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/", methods=["POST","GET"])
def login():
    if request.method == "POST":
        email = request.form.get("email",)
        password = request.form.get("password",)

        if validarUsuario(email, password):
            return render_template("homeUser.html")
        elif validarAdmin(email, password):
                return render_template("homeAdmin.html")
            
        return redirect(url_for("auth.login"))
        
    return render_template("login.html")


@auth_bp.route("/registro", methods=["POST","GET"])
def register():
    if request.method == "POST":
        nombre = request.form.get("name",)
        email = request.form.get("email",)
        password = request.form.get("password",)

        if emailExistente(email):
            flash("este email ya esta siendo utilizado")
            return redirect(url_for("auth.register"))
        
        if registrarUsuario(nombre,email,password):
            return redirect(url_for("auth.login"))
        else:
            flash("no se pudo registrar correctamente")
            return redirect(url_for("auth.register"))
    return render_template("registro.html")