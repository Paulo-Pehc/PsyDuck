from django.shortcuts import render, redirect
from psyPage.forms import RegisterForm
from psyPage.forms import LoginForm
from psyPage.forms import UpdateForm
from psyPage.models import Perguntas
from psyPage.models import Alternativas
from psyPage.models import Respostas
from django.contrib import messages
from django.contrib import auth
import json
from datetime import date
from django.contrib.auth.decorators import login_required




# Create your views here.
@login_required(login_url='psyPage:tela_login')
def index (request):

    if request.user.is_authenticated:
        # picture = request.user.picture.url
        nivel = request.user.nivel
        xp = request.user.xp
        
       #puxa todas as peguntas e as alternativas dessas perguntas 
        # perguntas = Perguntas.objects.prefetch_related('Alternativas').all()
        perguntas = Perguntas.objects.all().values("id", "texto", "categoria", "dificuldade")
        alternativas = Alternativas.objects.all().values("id", "texto", "pergunta_id")

        lista_js = json.dumps(list(perguntas), ensure_ascii=False)
        lista_js_alt = json.dumps(list(alternativas), ensure_ascii=False)


        if request.method == 'POST':

            reposta_qst1 = request.POST.get('qst_1')
            resposta_qst2 = request.POST.get('qst_2')
            resposta_qst3 = request.POST.get('qst_3')

            print(reposta_qst1)
            print(resposta_qst2)
            print(resposta_qst3)

            campo1 = reposta_qst1
            campo2 = resposta_qst2
            campo3 = resposta_qst3
         
            

            partes_campo1 = campo1.split('_') 
            partes_campo2 = campo2.split('_')
            partes_campo3 = campo3.split('_') 

            alt1 = int(partes_campo1[-2])
            alt2 = int(partes_campo2 [-2])
            alt3 = int(partes_campo3 [-2])
            pergunta1 = int(partes_campo1[-1])
            pergunta2 = int(partes_campo2[-1])
            pergunta3 = int(partes_campo3[-1])
        
            alternativa_enviada1 = json.loads(lista_js_alt)[alt1]
            alternativa_enviada2 = json.loads(lista_js_alt)[alt2]
            alternativa_enviada3 = json.loads(lista_js_alt)[alt3]
            pergunta_enviada1 = json.loads(lista_js)[pergunta1]
            pergunta_enviada2 = json.loads(lista_js)[pergunta2]
            pergunta_enviada3 = json.loads(lista_js)[pergunta3]

            print(alternativa_enviada1)
            print(pergunta_enviada1)
            


            alternativa_enviada_id1 = alternativa_enviada1['id']
            alternativa_enviada_id2 = alternativa_enviada2['id']
            alternativa_enviada_id3 = alternativa_enviada3['id']
            pergunta_enviada_id1 = pergunta_enviada1['id']
            pergunta_enviada_id2 = pergunta_enviada2['id']
            pergunta_enviada_id3 = pergunta_enviada3['id']


            alternativa_enviada_texto1_obj = Alternativas.objects.get(id = alternativa_enviada_id1)
            pergunta_enviada_texto1_obj = Perguntas.objects.get(id = pergunta_enviada_id1)


            alternativa_enviada_texto2_obj = Alternativas.objects.get(id = alternativa_enviada_id2)
            pergunta_enviada_texto2_obj = Perguntas.objects.get(id = pergunta_enviada_id2)

            alternativa_enviada_texto3_obj = Alternativas.objects.get(id = alternativa_enviada_id3)
            pergunta_enviada_texto3_obj = Perguntas.objects.get(id = pergunta_enviada_id3)            

            
            Respostas.objects.create(
                usuario = request.user,
                pergunta = pergunta_enviada_texto1_obj,
                alternativa = alternativa_enviada_texto1_obj,
                data_resposta = date.today(),
            )

            Respostas.objects.create(
                usuario = request.user,
                pergunta = pergunta_enviada_texto2_obj,
                alternativa = alternativa_enviada_texto2_obj,
                data_resposta = date.today(),
            )

            Respostas.objects.create(
                usuario = request.user,
                pergunta = pergunta_enviada_texto3_obj,
                alternativa = alternativa_enviada_texto3_obj,
                data_resposta = date.today(),
            )
            
            
            # Verifica se a alternativa está correta
            if alternativa_enviada_texto1_obj.correta:
                xp_ganho = pergunta_enviada_texto1_obj.get_xp()
                request.user.xp += xp_ganho
                request.user.save()

            if alternativa_enviada_texto2_obj.correta:
                xp_ganho = pergunta_enviada_texto2_obj.get_xp()
                request.user.xp += xp_ganho
                request.user.save()

            if alternativa_enviada_texto3_obj.correta:
                xp_ganho = pergunta_enviada_texto3_obj.get_xp()
                request.user.xp += xp_ganho
                request.user.save()

        return render(
            request,
            'psyPage/index.html',
            {
                'nivel':nivel,
                'xp':xp,
                'lista_js': lista_js,
                'lista_js_alt' : lista_js_alt,


            }
        )
    
    else:
        return redirect('psyPage:tela_login')

def telaEntrada (request):
    return render(
        request,
        'psyPage/pagina_inicial.html',
    )

def TelaCadastro (request):
    form = RegisterForm()

    if request.method == 'POST':
        form = RegisterForm(request.POST)

        if form.is_valid():
            form.save()
            messages.success(request, "Usuário Cadastrado!")
            return redirect('psyPage:tela_login')
        else:
            messages.error(request,'Cadastro Invalido.')        



    return render(
        request,
        'psypage/cadastro.html',
        {
            'form': form
        }
    )

def TelaLogin (request):

    if request.method == 'POST':
        form = LoginForm(request, data=request.POST)

        if form.is_valid():
            user = form.get_user()
            auth.login(request,user)
            messages.success(request, 'Usuário logado com sucesso. Bem vindo!')
            return redirect('psyPage:index')
        else:
            messages.error(request, 'Usuário ou senha estão incorretos!')

    else:  
        form = LoginForm()


    return render(
        request,
        'psyPage/login.html',
        {
            'form': form,
        }
    )

@login_required(login_url='psyPage:tela_login')
def Logout (request):
    auth.logout(request)
    return redirect('psyPage:tela_inicial')

@login_required(login_url='psyPage:tela_login')
def Telaperfil(request):
     form = UpdateForm(instance = request.user, disabled=True)

     if request.method != 'POST':
         return render(
             request,
             'psyPage/perfil.html',
             {
                 'form': form
             }
         )
     
     form = UpdateForm(data=request.POST, instance = request.user, disabled=True)

     if not form.is_valid():
         messages.error(request, 'Formulário inválido')
         return render(
             request,
             'psyPage/perfil.html',
             {
                 'form': form
             }
         )
     else:
         messages.success(request, 'Usuário atualizado')

         form.save()

         return redirect('psyPage:tela_perfil')