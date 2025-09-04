// Constantes reutilizáveis
const PHONE_NUMBER = '5511991856447';
const INSTAGRAM_URL = 'https://www.instagram.com/Dra.andressapace';

// Scroll suave para a seção de agendamento
function scrollToAgendamento() {
  document.getElementById('agendamento').scrollIntoView({ behavior: 'smooth' });
}

// Scroll suave para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Formulário de agendamento (simulação de envio)
const form = document.getElementById('agendamentoForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const successMessage = document.getElementById('successMessage');

    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      successMessage.classList.remove('hidden');

      setTimeout(() => {
        form.style.display = 'block';
        successMessage.classList.add('hidden');
        form.reset();
        submitButton.textContent = 'Solicitar Agendamento';
        submitButton.disabled = false;
      }, 5000);
    }, 2000);
  });
}

// Define data mínima como hoje
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// Funções do WhatsApp
function toggleWhatsApp() {
  const menu = document.getElementById('whatsappMenu');
  menu.classList.toggle('hidden');
}

function sendWhatsAppMessage(message) {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
}

// Função do Instagram
function openInstagram() {
  window.open(INSTAGRAM_URL, '_blank');
}

// Fechar menu do WhatsApp ao clicar fora (sem fechar ao clicar dentro do menu)
document.addEventListener('click', function (event) {
  const whatsappButton = document.getElementById('whatsappButton');
  const whatsappMenu = document.getElementById('whatsappMenu');
  if (!whatsappMenu || !whatsappButton) return;

  const clickedInsideButton = whatsappButton.contains(event.target);
  const clickedInsideMenu = whatsappMenu.contains(event.target);

  if (!clickedInsideButton && !clickedInsideMenu) {
    whatsappMenu.classList.add('hidden');
  }
});
