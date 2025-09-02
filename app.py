import os
from flask import Flask
from dotenv import load_dotenv
from controllers.auth_bp import auth_bp
from controllers.products_bp import products_bp
from controllers.routes_bp import routes_bp
from controllers.perfil_bp import perfil_bp
from controllers.comentarios_bp import comentario_bp
from controllers.products_comentary_bp import products_comentary_bp

load_dotenv()
app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY")

app.register_blueprint(auth_bp)
app.register_blueprint(products_bp)
app.register_blueprint(routes_bp)
app.register_blueprint(perfil_bp)
app.register_blueprint(comentario_bp)
app.register_blueprint(products_comentary_bp)

if __name__ == "__main__":
    app.run(debug=True) 