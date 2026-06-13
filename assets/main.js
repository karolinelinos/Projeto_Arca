document.getElementById('form_banda').addEventListener('submit', function (event) {

    event.preventDefault();
    alert('Banda indicada com sucesso!');
    this.reset();
});

document.addEventListener("DOMContentLoaded", function () {

    const secao = document.getElementById("home_gnr");
    const linhas = document.querySelectorAll(".tabela-guns tr");

    const observador = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {

                linhas.forEach((linha, index) => {
                    setTimeout(() => {
                        linha.classList.add("aparecer");
                    }, index * 240);
                });

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    observador.observe(secao);
});