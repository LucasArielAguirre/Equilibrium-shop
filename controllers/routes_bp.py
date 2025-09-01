from flask import Flask,render_template,redirect,request,blueprints

routes_bp = blueprints("routes",__name__)

@routes_bp.route("/homeAdmin")
def homeAdmin():
    return render_template("homeAdmin.html")
@routes_bp.route("/home", methods=["GET"])
def home():
    return render_template("homeUser.html")

@routes_bp.route("/sobreNosotros")
def sobreNosotros():
    return render_template("sobreNosotros.html")

@routes_bp.route("/productos")
def productos():
    return render_template("productos.html")

@routes_bp.route("/contactos/<id_user>", methods=["GET"])
def contactos():
    return render_template("contactos.html")

