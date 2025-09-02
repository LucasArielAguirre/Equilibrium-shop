from flask import flash,render_template,redirect,request,Blueprint,session, url_for

routes_bp = Blueprint("routes",__name__)

@routes_bp.route("/homeAdmin")
def homeAdmin():
    if "admin" not in session:
        flash("No tienes permiso para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    return render_template("homeAdmin.html")

@routes_bp.route("/home", methods=["GET"])
def home():
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    return render_template("homeUser.html")

@routes_bp.route("/sobreNosotros")
def sobreNosotros():
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    return render_template("sobreNosotros.html")

@routes_bp.route("/productos")
def productos():
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    return render_template("productos.html")

@routes_bp.route("/contactos", methods=["GET"])
def contactos():
    if "usuario" not in session:
        flash("debes iniciar sesión para acceder a esta pagina")
        return redirect(url_for("auth.login"))
    return render_template("contactos.html")


