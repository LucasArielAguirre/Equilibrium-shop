import os
from flask import Flask
from dotenv import load_dotenv
from controllers.auth_bp import auth_bp
from controllers.products_bp import products_bp
from controllers.routes_bp import routes_bp
app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY")

app.register_blueprint(auth_bp)
app.register_blueprint(products_bp)
app.register_blueprint(routes_bp)


if __name__ == "__main__":
    app.run(debug=True) 