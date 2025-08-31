from flask import Flask,render_template,redirect,request,blueprints
from models.db import post_json

routes_bp = blueprints("routes",__name__)

@routes_bp.route("/")
def home():
    return render_template("index.html")

@routes_bp.route("/sobreNosotros")
def sobreNosotros():
    return render_template("sobreNosotros.html")

@routes_bp.route("/productos")
def productos():
    return render_template("productos.html")

@routes_bp.route("/contactos", methods=["GET","POST"])
def contactos():
    if request.method == "POST":
        comentario = request.form.get("comentario")
        post_json("comentarios", {"mensaje":comentario})
        return redirect("/contactos")
    return render_template("contactos.html")

