<template>
    <section class="hero">
        <div class="glass">
        </div>
        <div class="col-50">
            <div class="hero-content">
                <p class="hero-title">
                    ONLY THE <br>
                    ABSOLUT BEST<br> of
                    <span class="highlight"><em>Super Sport Cars</em></span>
                </p>
                <br>
                <p class="hero-subtitle">
                Motors stands for automotive extravagance - more power, more comfort and more expertise.
                </p>
            </div>
        </div>

    </section>
</template>

<style scoped>

@keyframes descerSuave {
  from {
    opacity: 0;
    transform: translateY(-10px); /* Começa 40px acima da posição original */
  }
  to {
    opacity: 1;
    transform: translateY(0); /* Termina na posição original */
  }
}

.hero {
    position: relative;
    min-height: 100vh;
    background-image: url('/imgens/peter-broomfield-m3m-lnR90uM-unsplash.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    display: grid;
    grid-template-columns: 50% 50%;
    animation: descerSuave 0.8s ease-out forwards;
    
}

.col-50 {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 8rem;
    padding-top: 6rem;
    animation: descerSuave 0.8s ease-out forwards;
}

.col-25 {
    padding: 2rem;
}

.hero-content {
    max-width: 900px;
}

.hero-title {
    position: relative;
    color: #fff;
    font-size: 4.5rem;
    line-height: 1.1;
    margin: 0 0 1rem 0;
}

.hero-subtitle {
    position: relative;
    color: #fff;
    font-size: 20px;
    margin: 0;
}

.highlight {
    color: #B7E438;
}

.glass {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;

    width: 15vw;
    height: 100vh;
    /* Efeito de desfoque e contraste do vidro */

    backdrop-filter: blur(24px) saturate(140%);
    -webkit-backdrop-filter: blur(24px) saturate(140%);

    /* Gradiente sutil apenas para dar o reflexo de luz superior, sem sombra escura */
    background: linear-gradient(135deg,
            rgba(255, 255, 255, 0.12) 0%,
            rgba(255, 255, 255, 0.03) 50%,
            rgba(255, 255, 255, 0.01) 100%);
}
</style>