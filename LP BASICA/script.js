const redes = document.querySelector('.redes');
const servicos = document.querySelector('.servicos');


const observerServicos = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            redes.classList.add('ativa');
        } else {
            redes.classList.remove('ativa');
        }
    });
}, { threshold: 0.2 });

observerServicos.observe(servicos);



