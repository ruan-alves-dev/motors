<template>
    <header class="navbar">
        <ul class="nav-left">
            <li> <a href="#">Sobre</a></li>
            <li> <a href="#">Quem Somos?</a></li>
        </ul>

        <div class="logo px-3 py-1">
            <h1 class="titulo">MOTORS</h1>
        </div>

        <ul class="nav-right">
            <li> <a href="#">Entre em contato</a></li>
            <li> <a href="#">+ Carros</a></li>
        </ul>


        <div :class="['nav-fechado', { aberto: menuAberto }]">
            <ul>
                <li> <a href="#" @click="menuAberto = false">Sobre</a></li>
                <li> <a href="#" @click="menuAberto = false">Quem Somos?</a></li>
                <li> <a href="#" @click="menuAberto = false">Entre em contato</a></li>
                <li> <a href="#" @click="menuAberto = false">+ Carros</a></li>
            </ul>

        </div>

        <button class="btn-hamburger" @click="menuAberto = !menuAberto" :aria-expanded="menuAberto"
            aria-expanded="Abrir ou Fechar menu">
            <span :class="{ ativo: menuAberto }"></span>
            <span :class="{ ativo: menuAberto }"></span>
            <span :class="{ ativo: menuAberto }"></span>
        </button>
    </header>
</template>


<script setup>
import { ref } from 'vue'

// Estado inicial do menu
const menuAberto = ref(false)
</script>

<style scoped>
.navbar {
    background-color: black;
    position:relative;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    background: linear-gradient(90deg,
            rgba(10, 10, 12, 0.65) 0%,
            rgba(10, 10, 12, 0.92) 30%,
            rgba(10, 10, 12, 1) 50%,
            rgba(10, 10, 12, 0.92) 70%,
            rgba(10, 10, 12, 0.65) 100%);
    width: 100%;
}

.nav-left {
    grid-column: 1;
    justify-self: end;
}

.logo {
    grid-column: 2;
    justify-self: center;
}

.nav-right {
    grid-column: 3;
    justify-self: start;
}

.nav-left,
.nav-right {
    display: flex;
    align-items: center;
    gap: 30px;
    list-style: none;
    margin: 0;
    padding: 0;
}

.logo h1 {
    color: white;
    padding: 0 10px 0px 10px;
}

.btn-hamburger {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 5px;
}

.btn-hamburger span {
    display: block;
    width: 25px;
    height: 1px;
    background-color: #fff;
    margin: 5px 0;
    border-radius: 2px;
    transition: 0.3s;
}


.nav-left a,
.nav-right a {
    color: #fff;
    text-decoration: none;
    transition: color 0.3s;
}

.nav-right a:hover,
.nav-left a:hover {
    color: #B7E438;
}



.nav-fechado {
    display: none;
}

@media (max-width: 768px) {
    .btn-hamburger {
        display: block;
        grid-template-columns: 3;
        justify-self: center;
    }

    .nav-left,
    .nav-right {
        display: none
    }

    .nav-fechado {
        display: none;
        position: fixed;
        top: 100%;
        left: 0;
        width: 100%;
        background: black;
        z-index: 10;
        transform: translateX(100%);
        opacity: 0;
        visibility: hidden;

        /* Suaviza a transição */
        transition:
            transform 0.4s ease,
            opacity 0.4s ease,
            visibility 0s linear 0.4s;

    }

    .nav-fechado.aberto {
        display: block;
        position: absolute;
        transform: translateX(0);
        opacity: 1;
        visibility: visible;
        transition:
            transform 0.4s ease,
            opacity 0.4s ease,
            visibility 0s;

    }

    .nav-fechado ul {
        flex-direction: column;
        gap: 20px;
    }
}
</style>