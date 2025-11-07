<script setup>
import Footer from './components/Footer.vue';
import Header from './components/Header.vue';
import RecipeCard from './components/RecipeCard.vue';
import recipes from './assets/data.js'
import Banner from './components/Banner.vue'
import Button from './components/Button.vue';
</script>

<template>

<Header/>
<Banner>
  <p>🚨 <strong>NEW RECIPE:</strong> Triple Chocolate Chip Cookies! 🚨</p> <!--Esto da un poco más de control sobre la data que pasamos a nuestros componentes-->
</Banner>
<main>
<RecipeCard v-for="recipe in recipes" v-bind:recipe="recipe"/> <!--Coger receta del array -->
</main>
<Button>Load More</Button>
<Footer/>
</template>

<style scoped>



/* FOOTER STYLES */

/* ----------------- */



/* HEADER STYLES */

/* ----------------- */


/* RECIPE CARD STYLES */

/* ----------------- */



/* RECIPE CARD QUICKVIEW STYLES */
/* ----------------- */



/* RECIPE CARD IMAGE STYLES */

/* ----------------- */



/* BANNER STYLES */

/* ----------------- */



/* BUTTON STYLES */

/* ----------------- */



/* RECIPE LIST STYLES */
main{
  padding:10px;
  display:grid;
  grid-template-columns: 1fr;
  gap:10px;
  background:white;
}

@media (min-width:414px){
  main{
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width:768px){
  main{
    grid-template-columns: 1fr 1fr 1fr;
  }
}

@media (min-width:1200px){
  main{
    grid-template-columns: 1fr 1fr 1fr 1fr;
  }
}
/* ----------------- */

</style>
