<script setup>
    defineProps(['recipe']) // con esta macro  se puede pasar mas de un prop al componente pero nosotros solo tenemos que pasar en este caso la receta. 
    import RecipeCardImage from './RecipeCardImage.vue'
    import RecipeCardQuickview from './RecipeCardQuickview.vue'
    import {ref} from 'vue'

    const isImage=ref(true)
</script>

<template>
 <section class="recipe-card">
    <!--
    No dynamic: 
    <RecipeCardImage @click="isImage=false" v-if="isImage" :recipe/>  Se ha de pasar que receta es 
    <RecipeCardQuickview v-on:to-image="isImage=true" v-else :recipe/>
    -->
    <!--Dynamic: -->
    <component
      v-bind:is=" isImage ? RecipeCardImage : RecipeCardQuickview"
      v-bind:recipe="recipe"
      v-on:to-image="isImage=true"
      v-on:to-quickview="isImage=false"
    />
  </section>
</template>

<style scoped>
/* RECIPE CARD STYLES */
.recipe-card {
  width:100%;
  display:flex;
  flex-direction:column;
  border-radius:10px;
  box-shadow: 0 0 5px #ddd;
  padding:15px;
  text-align: center;
}

/* RECIPE CARD QUICKVIEW STYLES */



/* RECIPE CARD IMAGE STYLES */


</style>

