// Seleciona o botão de alternar tema
const themeBtn = document.getElementById('themeBtn');

// Adiciona o evento de clique
themeBtn.addEventListener('click', () => {
    // Alterna a classe 'light-mode' no corpo da página (body)
    document.body.classList.toggle('light-mode');
    
    // Altera o texto do botão dependendo do tema ativo
    if (document.body.classList.contains('light-mode')) {
        themeBtn.textContent = 'Mudar para Tema Escuro';
    } else {
        themeBtn.textContent = 'Mudar para Tema Claro';
    }
});