from flask import redirect,request,render_template,url_for,jsonify, Blueprint
from models.products import *

products_bp = Blueprint("products",__name__)

@products_bp.route("/agregarProducto", methods=["POST","GET"])
def agregarProductos():
    if request.method == "POST":
        img = request.form.get("img",)
        marca = request.form.get("marca",)
        precio = request.form.get("precio",)
        subClase = request.form.get("sub-clase",)
        talles = request.form.get("talles",)
        cantidad = request.form.get("cantidad",)
        respuesta = agregar_products(img,marca,precio,talles,subClase,cantidad)

        if respuesta == True:
            return redirect(url_for(""))
        return False
    return render_template()

@products_bp.route("/editarProducto/<id>", methods=["POST","GET"])
def editarProductos(id):
    if request.method == "POST":
        img = request.form.get("img",)
        marca = request.form.get("marca",)
        precio = request.form.get("precio",)
        subClase = request.form.get("sub-clase",)
        talles = request.form.get("talles",)
        cantidad = request.form.get("cantidad",)
        resultado = editar_Products(id,img,marca,precio,talles,subClase,cantidad)
        if resultado == True:
            return redirect(url_for(""))
        return False    
    return render_template("")        

@products_bp.route("/pedirProductos", methods=["POST"])
def pedirProductos():
    datos = pedir_products()
    if datos == False:
        return False
    return jsonify({"productos":datos})

@products_bp.route("/borrarProducto/<id>", methods=["POST"])
def borrarProductos(id):
    if request.method == "POST":
        respuesta = borrar_products(id)
        return respuesta