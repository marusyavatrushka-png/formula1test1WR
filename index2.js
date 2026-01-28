'use strict'

const quizForm = document.getElementById('formula1-quiz');
const pages = document.querySelectorAll('.page');
const nextButtons = document.querySelectorAll('.next-page');
const prevButtons = document.querySelectorAll('.prev-page');
const submitBtn = document.getElementById('submit-btn');
const restartBtn = document.getElementById('restart-quiz');
const resultsDiv = document.getElementById('results');
const driverTypeResult = document.getElementById('driver-type-result');
const progressBar = document.querySelector('.progress-bar');
const progressText = document.getElementById('progress-text');

let quiz = document.querySelector('#formula1-quiz');
let radio = document.querySelector('.radio');
let currentPage = 0;
const totalPages = pages.length;


quiz.addEventListener('submit', (event) => {
event.preventDefault();


for(let i = 0; i < radio.lenght; i++) {
if (radio[i].value === 'A'){
    result.innerHTML = '<h2>Ты - Макс Ферстаппен!</h2><p> Вы агрессивный и амбициозный гонщик! Как и Макс Ферстаппен, вы не боитесь рисковать, всегда идете на опережение и готовы бороться до конца. Вы импульсивны, но ваша решительность часто приводит к успеху.</p>'
} else if (radio[i].value === 'B'){
    result.innerHTML = '<h2>Ты - Льюис Хэмилтон!</h2><p>Вы стратег и перфекционист! Как и Льюис Хэмилтон, вы уделяете внимание деталям, предпочитаете продуманные решения и стремитесь к совершенству. Вы цените стабильность и методичный подход к достижению целей.</p>'

} else if (radio[i].value === 'C'){
    result.innerHTML = '<h2>Ты - Фернандо Алонсо!</h2><p> Вы опытный и мудрый гонщик! Как и Фернандо Алонсо, вы полагаетесь на свой опыт, умеете адаптироваться к ситуации и находить нестандартные решения. Вы терпеливы и знаете, что победа приходит к тому, кто умеет ждать.</p>'
}
}
})

let result = document.querySelector('#result');
const q = document.querySelector('input[name="q1"]:checked');
  
if (!q1) {
  resultDiv.innerHTML = '<p style="color: red;">Пожалуйста, выберите ответ на вопрос!</p>';
  return;
}

const answer = q.value;
let resultText = '';

document.querySelectorAll('.answer').forEach(answer => {
    answer.addEventListener('click', function() {
      document.querySelectorAll('.answer').forEach(item => {
        item.classList.remove('check');
      });
      this.classList.add('check');
      
      const radioInput = this.querySelector('.answer-input');
      if (radioInput) {
        radioInput.checked = true;
      }
    });
  });
  resultDiv.innerHTML = resultText;
  nextButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (!validateCurrentPage()) return;
        
        if (currentPage < totalPages - 1) {
            currentPage++;
            showPage(currentPage);
        } else {
            calculateAndShowResults();
        }
    });
});

prevButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (currentPage > 0) {
            currentPage--;
            showPage(currentPage);
        }
    });
});

function calculateAndShowResults() {
    const answers = [];
    for (let i = 0; i < totalPages; i++) {
        const page = pages[i];
        const selected = page.querySelector('input[type="radio"]:checked');
}
}

        