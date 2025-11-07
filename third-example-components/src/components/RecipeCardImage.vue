<script setup>
defineProps(['recipe'])
</script>

<template>
    <img v-on:click="$emit('to-quickview')" :src="'/photos/'+recipe.image"/>
</template>

<style scoped>

img { /*Antes el selector era .recipe-card img pero como ahora esto solo afecta a la img no hace falta*/
  aspect-ratio: 1/1;
  width:100%;
  border-radius:5px;
  cursor:pointer;
  opacity:0.9;
  transition: opacity 0.2s;
}
img:hover{
  opacity:1;
}
</style>