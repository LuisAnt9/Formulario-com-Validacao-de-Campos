// Ano automático no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// ========== MÁSCARAS ==========

// Máscara CPF
document.getElementById('cpf').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 11) {
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = value;
    }
});

// Máscara Data de Nascimento
document.getElementById('dataNascimento').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 8) {
        value = value.replace(/(\d{2})(\d)/, '$1/$2');
        value = value.replace(/(\d{2})(\d)/, '$1/$2');
        e.target.value = value;
    }
});

// Máscara Telefone
document.getElementById('telefone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/(\d{2})(\d)/, '($1) $2');
    value = value.replace(/(\d{4})(\d)/, '$1-$2');
    e.target.value = value;
});

// Máscara CEP
document.getElementById('cep').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 8) {
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
        e.target.value = value;
    }
});

// ========== VALIDAÇÃO DE SENHA EM TEMPO REAL ==========

document.getElementById('senha').addEventListener('input', function(e) {
    const senha = e.target.value;
    document.getElementById('req1').className = senha.length >= 8 ? 'valid' : '';
    document.getElementById('req2').className = /[A-Z]/.test(senha) ? 'valid' : '';
    document.getElementById('req3').className = /[a-z]/.test(senha) ? 'valid' : '';
    document.getElementById('req4').className = /[0-9]/.test(senha) ? 'valid' : '';
    document.getElementById('req5').className = /[!@#$%^&*(),.?":{}|<>]/.test(senha) ? 'valid' : '';
});

// ========== TOGGLE PASSWORD ==========

function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === 'password' ? 'text' : 'password';
}

// Tornar a função global
window.togglePassword = togglePassword;

// ========== VALIDAÇÃO CPF ==========

function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    
    // Verifica se tem 11 dígitos
    if (cpf.length !== 11) return false;
    
    // Verifica se não é sequência repetida
    if (/^(\d)\1{10}$/.test(cpf)) return false;
    
    // Validação do primeiro dígito verificador
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let resto = 11 - (soma % 11);
    let digito1 = resto >= 10 ? 0 : resto;
    
    // Validação do segundo dígito verificador
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = 11 - (soma % 11);
    let digito2 = resto >= 10 ? 0 : resto;
    
    return digito1 === parseInt(cpf.charAt(9)) && digito2 === parseInt(cpf.charAt(10));
}

// ========== VALIDAÇÃO DE DATA ==========

function validarData(data) {
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    if (!regex.test(data)) return false;
    
    const [, dia, mes, ano] = data.match(regex);
    const d = new Date(ano, mes - 1, dia);
    
    return d.getFullYear() == ano && d.getMonth() == mes - 1 && d.getDate() == dia;
}

// ========== VALIDAÇÃO DE SENHA ==========

function validarSenha(senha) {
    return senha.length >= 8 &&
           /[A-Z]/.test(senha) &&
           /[a-z]/.test(senha) &&
           /[0-9]/.test(senha) &&
           /[!@#$%^&*(),.?":{}|<>]/.test(senha);
}

// ========== CALCULAR IDADE ==========

function calcularIdade(dataNascimento) {
    const [dia, mes, ano] = dataNascimento.split('/');
    const nascimento = new Date(ano, mes - 1, dia);
    const hoje = new Date();
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mesAtual = hoje.getMonth();
    const diaAtual = hoje.getDate();
    
    if (mesAtual < nascimento.getMonth() || (mesAtual === nascimento.getMonth() && diaAtual < nascimento.getDate())) {
        idade--;
    }
    
    return idade;
}

// ========== BUSCAR CEP ==========

document.getElementById('buscarCep').addEventListener('click', function() {
    const cidade = prompt('Digite o nome da cidade:');
    if (cidade) {
        alert('Funcionalidade de busca de CEP por cidade seria implementada aqui usando a API ViaCEP');
    }
});

// ========== BUSCAR ENDEREÇO PELO CEP (ViaCEP) ==========

document.getElementById('cep').addEventListener('blur', function() {
    const cep = this.value.replace(/\D/g, '');
    if (cep.length === 8) {
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById('rua').value = data.logradouro || '';
                    document.getElementById('bairro').value = data.bairro || '';
                    document.getElementById('cidade').value = data.localidade || '';
                    document.getElementById('estado').value = data.uf || '';
                }
            })
            .catch(error => {
                console.error('Erro ao buscar CEP:', error);
            });
    }
});

// ========== VALIDAÇÃO E SUBMIT DO FORMULÁRIO ==========

document.getElementById('cadastroForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let valido = true;
    
    // Limpar erros anteriores
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
    
    // Lista de campos obrigatórios
    const camposObrigatorios = [
        'nome', 'cpf', 'dataNascimento', 'telefone', 'sexo', 
        'rua', 'numero', 'cep', 'cidade', 'estado', 
        'apelido', 'email', 'senha', 'repetirSenha'
    ];
    
    // Validar campos obrigatórios vazios
    camposObrigatorios.forEach(campo => {
        const input = document.getElementById(campo);
        if (!input.value.trim()) {
            input.classList.add('error');
            document.getElementById(campo + 'Error').style.display = 'block';
            valido = false;
        }
    });
    
    // Validar CPF
    const cpf = document.getElementById('cpf').value;
    if (cpf && !validarCPF(cpf)) {
        document.getElementById('cpf').classList.add('error');
        document.getElementById('cpfError').style.display = 'block';
        valido = false;
    }
    
    // Validar Data de Nascimento
    const data = document.getElementById('dataNascimento').value;
    if (data && !validarData(data)) {
        document.getElementById('dataNascimento').classList.add('error');
        document.getElementById('dataError').style.display = 'block';
        valido = false;
    }
    
    // Validar Email
    const email = document.getElementById('email').value;
    if (email && !email.includes('@')) {
        document.getElementById('email').classList.add('error');
        document.getElementById('emailError').style.display = 'block';
        valido = false;
    }
    
    // Validar Senha
    const senha = document.getElementById('senha').value;
    if (senha && !validarSenha(senha)) {
        document.getElementById('senha').classList.add('error');
        document.getElementById('senhaError').style.display = 'block';
        valido = false;
    }
    
    // Validar se as senhas coincidem
    const repetirSenha = document.getElementById('repetirSenha').value;
    if (senha !== repetirSenha) {
        document.getElementById('repetirSenha').classList.add('error');
        document.getElementById('repetirSenhaError').style.display = 'block';
        valido = false;
    }
    
    // Se tudo estiver válido, redirecionar
    if (valido) {
        const idade = calcularIdade(data);
        const apelido = document.getElementById('apelido').value;
        
        // Salvar dados no localStorage
        localStorage.setItem('apelido', apelido);
        localStorage.setItem('idade', idade);
        
        // Redirecionar baseado na idade
        if (idade < 18) {
            window.location.href = 'menor.html';
        } else {
            window.location.href = 'bemvindo.html';
        }
    } else {
        // Scroll para o primeiro erro
        const primeiroErro = document.querySelector('.error');
        if (primeiroErro) {
            primeiroErro.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});