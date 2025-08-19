from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone
from datetime import date


class Niveis(models.Model):
    nome = models.CharField(max_length=30)
    pontos_necessarios = models.IntegerField()
    descricao = models.TextField(max_length=500)

    def __str__(self):
        return self.nome



class CustomUser(AbstractUser):
    picture = models.ImageField(blank=True, upload_to='pictures/%y/%m/')
    nivel = models.ForeignKey(Niveis, on_delete= models.SET_NULL, null=True, blank=True,)
    data_criacao = models.DateTimeField(default=timezone.now)
    xp = models.IntegerField(default=0)

    def adicionar_xp(self, quantidade):
        self.xp += quantidade
        self.save()

        # Verifica se o usuário deve subir de nível
        niveis_disponiveis = Niveis.objects.filter(pontos_necessarios__lte=self.xp).order_by('-pontos_necessarios')
        if niveis_disponiveis.exists():
            novo_nivel = niveis_disponiveis.first()
            if self.nivel != novo_nivel:
                self.nivel = novo_nivel
                self.save()

    def __str__(self):
      return f"{self.first_name} {self.last_name}".strip() or self.username


class Recompensas(models.Model):
    nome = models.CharField(max_length=20)
    descricao = models.TextField(max_length=100)
    nivel_necessario = models.ForeignKey(Niveis, on_delete= models.CASCADE)

    def __str__(self):
        return self.nome


class Perguntas(models.Model):
    DIFICULDADE_CHOICES = [
        ('iniciante', 'Iniciante'),
        ('intermediario', 'Intermediário'),
        ('avancado', 'Avançado'),
    ]

    texto = models.TextField(max_length=200)
    categoria = models.CharField(max_length=20)
    dificuldade = models.CharField(max_length=20, choices=DIFICULDADE_CHOICES, null= True)

    def get_xp(self):
        if self.dificuldade == 'iniciante':
            return 1
        elif self.dificuldade == 'intermediario':
            return 2
        elif self.dificuldade == 'avancado':
            return 3
        return 0

    def __str__(self):
        return self.texto

    
class Alternativas(models.Model):
    pergunta = models.ForeignKey(Perguntas, on_delete=models.CASCADE, related_name='Alternativas')
    texto = models.CharField(max_length=50)
    correta = models.BooleanField(default=False)

    def __str__(self):
        return self.texto

class Respostas(models.Model):
    usuario = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='respostas')
    pergunta = models.ForeignKey(Perguntas, on_delete=models.CASCADE, related_name='respostas')
    alternativa = models.ForeignKey(Alternativas, on_delete=models.CASCADE, related_name='respostas')
    data_resposta = models.DateTimeField(auto_now_add=True)


    def save(self, *args, **kwargs):
        # Verifica se a resposta é nova
        if not self.pk and self.alternativa.correta:
            xp_ganho = self.pergunta.get_xp()
            self.usuario.adicionar_xp(xp_ganho)
        super().save(*args, **kwargs)


    def __str__(self):
          return f"{self.usuario} respondeu: {self.alternativa}"

# Create your models here.
