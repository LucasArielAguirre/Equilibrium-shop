from flask import redirect,request,render_template,url_for,jsonify, blueprints
from models.db import *

products_bp = blueprints("products",__name__)


@products_bp.route("/editarPRoducto/<id>", methods=["POST","GET"])
def editarPRoductos(id):
    if request.method == "POST":
        respuesta = update_json(f"productos/{id}")
        return respuesta 

@products_bp.route("/pedirProductos", methods=["POST","GET"])
def pedirProductos():
    if request.method == "POST":
        datos = get_json("productos")
        if not datos:
            return False
        return jsonify({"productos":datos})
    
