/**
 * PORTFÓLIO PESSOAL - JAVASCRIPT
 * Funcionalidades: Validação de formulário, menu responsivo e interações
 * Desenvolvido com JavaScript vanilla, sem frameworks
 */

// ===== MENU RESPONSIVO =====
/**
 * Controla o menu hamburger em dispositivos móveis
 * Alterna entre mostrar/esconder o menu ao clicar no ícone
 */
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    // Abre/fecha o menu ao clicar no hamburger
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});

// ===== VALIDAÇÃO DE FORMULÁRIO =====
/**
 * Valida e processa o formulário de contato
 * Verifica: nome (não vazio), email (formato válido), mensagem (não vazio)
 */
const contactForm = document.getElementById('contactForm');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const mensagemInput = document.getElementById('mensagem');

// Elementos de erro
const nomeError = document.getElementById('nomeError');
const emailError = document.getElementById('emailError');
const mensagemError = document.getElementById('mensagemError');

/**
 * Valida o campo de nome
 * @returns {boolean} true se válido, false caso contrário
 */
function validarNome() {
    const nome = nomeInput.value.trim();
    
    if (nome === '') {
        nomeError.textContent = 'Por favor, insira seu nome completo.';
        nomeInput.classList.add('error');
        return false;
    }
    
    if (nome.length < 3) {
        nomeError.textContent = 'O nome deve ter pelo menos 3 caracteres.';
        nomeInput.classList.add('error');
        return false;
    }
    
    nomeError.textContent = '';
    nomeInput.classList.remove('error');
    return true;
}

/**
 * Valida o campo de email
 * Utiliza expressão regular para verificar formato válido
 * @returns {boolean} true se válido, false caso contrário
 */
function validarEmail() {
    const email = emailInput.value.trim();
    // Expressão regular para validar email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        emailError.textContent = 'Por favor, insira seu email.';
        emailInput.classList.add('error');
        return false;
    }
    
    if (!regexEmail.test(email)) {
        emailError.textContent = 'Por favor, insira um email válido (ex: usuario@dominio.com).';
        emailInput.classList.add('error');
        return false;
    }
    
    emailError.textContent = '';
    emailInput.classList.remove('error');
    return true;
}

/**
 * Valida o campo de mensagem
 * @returns {boolean} true se válido, false caso contrário
 */
function validarMensagem() {
    const mensagem = mensagemInput.value.trim();
    
    if (mensagem === '') {
        mensagemError.textContent = 'Por favor, escreva uma mensagem.';
        mensagemInput.classList.add('error');
        return false;
    }
    
    if (mensagem.length < 10) {
        mensagemError.textContent = 'A mensagem deve ter pelo menos 10 caracteres.';
        mensagemInput.classList.add('error');
        return false;
    }
    
    mensagemError.textContent = '';
    mensagemInput.classList.remove('error');
    return true;
}

/**
 * Valida o formulário completo
 * @returns {boolean} true se todos os campos são válidos
 */
function validarFormulario() {
    const nomeValido = validarNome();
    const emailValido = validarEmail();
    const mensagemValida = validarMensagem();
    
    return nomeValido && emailValido && mensagemValida;
}

/**
 * Limpa os campos do formulário
 * Remove valores e mensagens de erro
 */
function limparFormulario() {
    nomeInput.value = '';
    emailInput.value = '';
    mensagemInput.value = '';
    
    nomeInput.classList.remove('error');
    emailInput.classList.remove('error');
    mensagemInput.classList.remove('error');
    
    nomeError.textContent = '';
    emailError.textContent = '';
    mensagemError.textContent = '';
}

/**
 * Exibe o modal de sucesso
 */
function exibirModalSucesso() {
    const successModal = document.getElementById('successModal');
    successModal.style.display = 'block';
}

/**
 * Fecha o modal de sucesso
 */
function fecharModalSucesso() {
    const successModal = document.getElementById('successModal');
    successModal.style.display = 'none';
}

// Event listeners para validação em tempo real
nomeInput.addEventListener('blur', validarNome);
emailInput.addEventListener('blur', validarEmail);
mensagemInput.addEventListener('blur', validarMensagem);

// Limpa erros ao digitar
nomeInput.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        nomeError.textContent = '';
        this.classList.remove('error');
    }
});

emailInput.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        emailError.textContent = '';
        this.classList.remove('error');
    }
});

mensagemInput.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        mensagemError.textContent = '';
        this.classList.remove('error');
    }
});

// ===== ENVIO DO FORMULÁRIO =====
/**
 * Processa o envio do formulário
 * Valida todos os campos e simula o envio
 */
contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Previne o envio padrão do formulário
    
    // Valida o formulário
    if (validarFormulario()) {
        // Simula o envio (em produção, isso seria uma requisição AJAX/Fetch)
        console.log('Formulário válido! Dados:');
        console.log('Nome:', nomeInput.value);
        console.log('Email:', emailInput.value);
        console.log('Mensagem:', mensagemInput.value);
        
        // Limpa o formulário
        limparFormulario();
        
        // Exibe modal de sucesso
        exibirModalSucesso();
    }
});

// ===== CONTROLE DO MODAL =====
/**
 * Fecha o modal ao clicar no botão de fechar
 */
const closeModalBtn = document.getElementById('closeModalBtn');
closeModalBtn.addEventListener('click', fecharModalSucesso);

/**
 * Fecha o modal ao clicar no X
 */
const closeBtn = document.querySelector('.close');
closeBtn.addEventListener('click', fecharModalSucesso);

/**
 * Fecha o modal ao clicar fora do conteúdo
 */
const successModal = document.getElementById('successModal');
window.addEventListener('click', function(event) {
    if (event.target === successModal) {
        fecharModalSucesso();
    }
});

// ===== EFEITOS ADICIONAIS =====
/**
 * Anima as barras de nível de idiomas quando entram em vista
 */
document.addEventListener('DOMContentLoaded', function() {
    const nivelPreenchidos = document.querySelectorAll('.nivel-preenchido');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Elemento entrou em vista, inicia a animação
                entry.target.style.animation = 'none';
                // Força o reflow para reiniciar a animação
                void entry.target.offsetWidth;
                entry.target.style.animation = '';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    nivelPreenchidos.forEach(elemento => {
        observer.observe(elemento);
    });
});

console.log('✓ Script carregado com sucesso!');
console.log('✓ Validação de formulário ativa');
console.log('✓ Menu responsivo ativo');
