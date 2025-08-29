function sobre(){
  window.location.href = "{{url_for('doende_horrendo')}}"
}
    let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
} 

// Seleciona o elemento do Peixe Koi e a div onde o conteúdo será inserido
const peixeKoiDiv = document.querySelector('.peixe-koi-conteudo');
const conteudoDinamicoDiv = document.getElementById('conteudo-dinamico');

// Adiciona um "ouvinte de evento" para o clique
peixeKoiDiv.addEventListener('click', function() {
    // Pega a URL da API do atributo data-url
    const url = this.dataset.url;

    // Faz a requisição para o servidor Flask
    fetch(url)
        .then(response => response.text()) // Converte a resposta para texto
        .then(conteudo => {
            // Insere o conteúdo na div dinâmica
            conteudoDinamicoDiv.innerHTML = conteudo;
        })
        .catch(error => console.error('Erro ao carregar o conteúdo:', error));
});
