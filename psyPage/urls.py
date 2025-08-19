from django.urls import path
from psyPage import views

app_name = 'psyPage'

#aqui definimos a url e informamos view e template que irão ser renderizados
urlpatterns = [
    path('psiduck/', views.telaEntrada, name='tela_inicial'),
    path ('psiduck/cadastro/', views.TelaCadastro, name='tela_cadastro'),
    path ('psiduck/login/', views.TelaLogin, name="tela_login"),
    path ('psiduck/logout/', views.Logout, name="logout"),
    path('psiduck/index/', views.index, name='index'),
    path('psiduck/perfil/', views.Telaperfil, name='tela_perfil'),
    
]