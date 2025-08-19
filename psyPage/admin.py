from django.contrib import admin
from psyPage import models
from django.contrib.auth.admin import UserAdmin

@admin.register(models.CustomUser)
class UserAdmin(admin.ModelAdmin):
    list_display = 'id', 'username', 'first_name','last_name', 'nivel',
    ordering = 'id',
    search_fields = 'id', 'username', 'first_name', 'last_name'
    list_per_page = 10
    list_max_show_all = 200
    list_display_links = 'id', 'username', 'first_name', 'last_name',


@admin.register(models.Niveis)
class LevelAdmin(admin.ModelAdmin):
    list_display = 'id', 'nome','descricao', 'pontos_necessarios',
    ordering = 'id',
    search_fields = 'id','nome', 'descricao',
    list_per_page = 10
    list_max_show_all = 200
    list_display_links = 'id','nome', 'descricao',


@admin.register(models.Recompensas)
class RecomensasAdmin(admin.ModelAdmin):
    list_display = 'id', 'nome', 'descricao', 'nivel_necessario'
    ordering = 'id',
    search_fields = 'id', 'nome',
    list_per_page = 10
    list_max_show_all = 200
    list_display_links = 'id','nome', 'descricao',


@admin.register(models.Perguntas)
class PerguntasAdmin(admin.ModelAdmin):
    list_display = 'id', 'texto', 'categoria', 'dificuldade'
    ordering = 'id',
    search_fields = 'id', 'texto','categoria',
    list_per_page = 10
    list_max_show_all = 200
    list_display_links = 'id','texto', 'categoria',


@admin.register(models.Alternativas)
class AlternativasAdmin(admin.ModelAdmin):
    list_display = 'id', 'pergunta', 'texto', 'correta'
    ordering = 'id',
    search_fields = 'id', 'pergunta',
    list_per_page = 10
    list_max_show_all = 200
    list_display_links = 'id','pergunta', 'texto',

@admin.register(models.Respostas)
class RespostasAdmin(admin.ModelAdmin):
    list_display = 'id', 'usuario', 'pergunta', 'alternativa', 'data_resposta',
    ordering = 'id', 'data_resposta',
    search_fields = 'id', 'usuario','pergunta',
    list_per_page = 10
    list_max_show_all = 200
    list_display_links = 'id','usuario', 'pergunta', 'alternativa',


# Register your models here.
