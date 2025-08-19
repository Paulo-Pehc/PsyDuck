from django import forms
from django.core.exceptions import ValidationError
from .import models
import re
from django.contrib.auth.forms import AuthenticationForm


class RegisterForm(forms.ModelForm):
    confirmar_senha = forms.CharField(
        widget=forms.PasswordInput(
            attrs={'placeholder': 'Confirme sua senha', 'id': 'confirma'}
        ),
        required=False
    )

    class Meta:
        model = models.CustomUser
        fields = ('username', 'first_name', 'last_name', 'email', 'password',)
        labels = {
            'username': 'Nome de usuário',
            'first_name': 'Nome',
            'last_name': 'Sobrenome',
            'email': 'E-mail',
            'password': 'Senha'
        }

        widgets = {
            'username': forms.TextInput(attrs={'id': 'username', 'placeholder': 'Insira seu nome de usuário'}),
            'first_name': forms.TextInput(attrs={'id': 'name', 'placeholder': 'Insira seu primeiro nome'}),
            'last_name': forms.TextInput(attrs={'id': 'sobrenome', 'placeholder': 'Insira seu sobrenome'}),
            'email': forms.EmailInput(attrs={'id': 'email', 'placeholder': 'Insira seu E-mail'}),
            'password': forms.PasswordInput(attrs={'id': "senha", 'placeholder': 'Insira uma senha'}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in ['username', 'first_name', 'last_name', 'email', 'password']:
            self.fields[field].required = False

    def clean_email(self):
        email = self.cleaned_data.get('email')

        if not email:
            self.add_error('email', 'Por favor preencha o campo de E-mail')

        if models.CustomUser.objects.filter(email=email).exists():
            self.add_error(
                'email',
                ValidationError("Este E-mail já está cadastrado")
            )

        return email
    
    def clean_password(self):
        password = self.cleaned_data.get('password')

        #verifica o comprimento da senha
        if len(password) < 8:
            raise forms.ValidationError(
                'A Senha deve conter pelo menos 8 caracteres.'
            )
        

        #verifica se contém pelo menos uma letra maiuscula
        if not re.search(r'[A-Z]', password):
            raise forms.ValidationError(
                "A senha deve conter pelo menos uma letra maiúscula."
            )
        
        #verifica se contém pelo menos uma leta minúscula
        if not re.search(r'[a-z]',password):
            raise forms.ValidationError(
                "A senha deve conter pelo menos uma letra minúscula"
            )
        
        #verifica se contém pelo menos um numero
        if not re.search(r'\d', password):
            raise forms.ValidationError(
                "A senha deve conter pelo menos um número."
            )
        
        #verifica se contém pelo menos um caractere especial
        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
            raise forms.ValidationError(
                "A senha deve conter pelo menos um caractere especial."
            )

        return password
    

    def clean(self):
        cleaned_data = super().clean()

        user_name = cleaned_data.get('username')
        first_name = cleaned_data.get('first_name')
        last_name = cleaned_data.get('last_name')
        email = cleaned_data.get('email')
        password = cleaned_data.get('password')
        confirmar_senha = cleaned_data.get('confirmar_senha')


        if not user_name:
            self.add_error(
                'username', 'Por favor, insira um nome de usuário.'
            )

        if not first_name:
            self.add_error(
                'first_name', 'Por favor, Insira seu primeiro nome.'
            )

        if not last_name:
            self.add_error(
                'last_name', 'Por favor, insira seu sobrenome.'
            )

        
        if password and confirmar_senha and password != confirmar_senha:
            self.add_error('confirmar_senha', 'As senhas não coincidem')

        return cleaned_data
    
    def save(self, commit=True):
        user = super().save(commit=False)
        password = self.cleaned_data.get('password')
        if password:
            user.set_password(password)  # 🔐 Aplica hashing seguro
        if commit:
            user.save()
        return user



      

class LoginForm(AuthenticationForm):
    username = forms.CharField(
        label='Usuário',
        widget= forms.TextInput(attrs={
            'placeholder': 'Digite seu nome de usuário.'
        }),
        
    )


    password = forms.CharField(
        label='Password',
        widget= forms.PasswordInput(attrs={
            'placeholder': 'Digite sua senha.'
        }),

    )
    


class UpdateForm(forms.ModelForm):

    username = forms.CharField(
        min_length=2,
        max_length=30,
        required=True,
        help_text='Obrigatório',
        error_messages={
            'min_length': 'Por favor, adicione mais duas letras.'
        }
    )


    first_name = forms.CharField(
        min_length=2,
        max_length=30,
        required=True,
        help_text='Obrigatório',
        error_messages={
            'min_length': 'Por favor, adicione mais duas letras.'
        }
    )


    last_name = forms.CharField(
        min_length=2,
        max_length=30,
        required=True,
        help_text='Obrigatório',
        error_messages={
            'min_length': 'Por favor, adicione mais duas letras.'
        }
    )


    email = forms.EmailField(
        required=True,
        help_text='Obrigatório',
    )


    password = forms.CharField(
        label="Password",
        strip=False,
        widget=forms.PasswordInput(attrs={"autocomplete": "nova-senha"}),
        required=False
    )


    confirmar_senha = forms.CharField(
        label="Confirmar Senha",
        strip=False,
        widget=forms.PasswordInput(attrs={"autocomplete": "nova-senha"}),
        required=False
    )


    class Meta:
        model = models.CustomUser
        fields = (
            'first_name', 'last_name', 'username', 'email'
        )


    def __init__(self, *args, disabled=False,**kwargs):
        super().__init__(*args, **kwargs)


        for field_name in self.fields:
            self.fields[field_name].required = False
            if disabled:
                self.fields[field_name].widget.attrs['disabled'] = 'disabled'


    def save(self, commit=True):
        cleaned_data = self.cleaned_data
        user = super().save(commit=False)
        password = cleaned_data.get('password')

        if password:
            user.set_password(password)

        if commit:
            user.save()

        return user

    def clean_email(self):
        email = self.cleaned_data.get('email')

        if not email:
            raise forms.ValidationError('Por favor preencha o campo de E-mail')

        if models.CustomUser.objects.filter(email=email).exclude(pk=self.instance.pk).exists():
            raise forms.ValidationError("Este E-mail já está cadastrado")

        return email

    def clean_password(self):
        password = self.cleaned_data.get('password')

        if not password:
            return password

        if len(password) < 8:
            raise forms.ValidationError('A Senha deve conter pelo menos 8 caracteres.')

        if not re.search(r'[A-Z]', password):
            raise forms.ValidationError("A senha deve conter pelo menos uma letra maiúscula.")

        if not re.search(r'[a-z]', password):
            raise forms.ValidationError("A senha deve conter pelo menos uma letra minúscula.")

        if not re.search(r'\d', password):
            raise forms.ValidationError("A senha deve conter pelo menos um número.")

        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
            raise forms.ValidationError("A senha deve conter pelo menos um caractere especial.")

        return password

    def clean(self):
        cleaned_data = super().clean()

        user_name = cleaned_data.get('username')
        first_name = cleaned_data.get('first_name')
        last_name = cleaned_data.get('last_name')
        password = cleaned_data.get('password')
        confirmar_senha = cleaned_data.get('confirmar_senha')

        if not user_name:
            self.add_error('username', 'Por favor, insira um nome de usuário.')

        if not first_name:
            self.add_error('first_name', 'Por favor, insira seu primeiro nome.')

        if not last_name:
            self.add_error('last_name', 'Por favor, insira seu sobrenome.')

        if 'confirmar_senha' in self.cleaned_data and 'password' in self.cleaned_data:
            if password and confirmar_senha and password != confirmar_senha:
                self.add_error('confirmar_senha', 'As senhas não coincidem')

        return cleaned_data
    


    