from flask import redirect,request,render_template,url_for,jsonify, Blueprint,session,flash
from models.products import *

products_bp = Blueprint("products",__name__)

@products_bp.route("/agregarProducto", methods=["POST","GET"])
def agregarProductos():
    if "admin" not in session:
        flash("No tienes permiso para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        img = request.form.get("img",)
        marca = request.form.get("marca",)
        precio = request.form.get("precio",)
        subClase = request.form.get("sub-clase",)
        talles = request.form.get("talles",)
        cantidad = request.form.get("cantidad",)
        genero = request.form.get("genero",)
        respuesta = agregar_products(img,marca,precio,talles,subClase,cantidad,genero)

        if respuesta == True:
            flash("Producto agregado correctamente")
            return redirect(url_for("routes.homeAdmin"))
        else:
            flash("No se pudo agregar el producto")
            return redirect(url_for("routes.homeAdmin"))
    return render_template("agregarProducto.html")

@products_bp.route("/editarProducto/<id>", methods=["POST","GET"])
def editarProductos(id):
    if "admin" not in session:
        flash("No tienes permiso para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        img = request.form.get("img",)
        nombre = request.form.get("nombre",)
        marca = request.form.get("marca",)
        precio = request.form.get("precio",)
        subClase = request.form.get("sub-clase",)
        talles = request.form.get("talles",)
        cantidad = request.form.get("cantidad",)
        genero = request.form.get("genero",)
        resultado = editar_Products(id, img, nombre, marca, subClase, precio, talles, cantidad, genero)
        
        if resultado == True:
            flash("Producto editado correctamente")
            print("hola")
            return redirect(url_for("routes.homeAdmin"))
            print("hola")
        else:
            flash("No se pudo editar el producto")
            print("hola desde el else")
            return redirect(url_for("routes.homeAdmin"))  
    datos = ver_products(id)  
    return render_template("editarProducto.html", producto=datos)        

@products_bp.route("/pedirProductos", methods=["GET"])
def pedirProductos():
    datos = pedir_products()
    if datos == False:
        return False
    return jsonify({"productos":datos})

@products_bp.route("/borrarProducto/<id>", methods=["GET"])
def borrarProductos(id):
    if request.method == "POST":
        respuesta = borrar_products(id)
        return respuesta
    
@products_bp.route("/productos/<id>", methods=["GET"])
def Producto(id):
    if "admin" not in session and "usuario" not in session:
        flash("No tienes permiso para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    
    respuesta = ver_products(id)
    if respuesta == False:
        return False
    return render_template("producto.html", producto=respuesta)