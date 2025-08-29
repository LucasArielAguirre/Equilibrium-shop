from flask import Flask,render_template,redirect,request,blueprints
from models.db import *

routes_bp = blueprints("routes",__name__)


#crear las rutas de contactos, sombreNosotros, home, productos y perfil
# crear un archivo en controllers de perfil y crear las rutas editar perfil, cerrar sesión...
#la ruta contactos tiene que resivir el comentario y por la funcion post_json() cargarla a la base de datos
#acordate que toda la logica va dentro de models
