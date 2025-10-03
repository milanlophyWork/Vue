<script> 
  // javascript/Logic : <script setup> setup cannot have es module exports 
  export default {
    data(){ // using optionsAPI: ie object or options. We use data , methods. 
      return {
        name :'Milan Lophy',
        status : true,
        isLogin : 'sign in',
        tasks : ['task1', 'task2', 'task3'],
        link : 'https://google.com'
      }
    },
    methods: {
      toggleStatus(){
        this.status = !this.status
      }
    }
  }
</script>

<template>
  <!-- Output Render // We can use data in script in template block -->
  <h1>Hello {{name}}</h1>

  <!-- directories allow us to make template dynamic ie it allows us to use conditionals (v-if), events(v-on), loops(v-for) inside template block. v-if is one such directory -->
  <p v-if="status">User is active</p> <!-- v-if for conditionals -->
  <p v-else>User not found</p>

  <p v-if="isLogin === 'login'">Login successful</p> <!-- using directories with strings -->
  <p v-else-if="isLogin === 'sign in'">Please sign in to continue</p>
  <p v-else>Register</p>

  <h3>Tasks : </h3>
  <ul>
    <li v-for="task in tasks" :key="task">{{ task }}</li> <!-- v-for to iterate over array -->
  </ul>

  <!-- <a v-bind:href="link">Search Google</a> // v-bind to bind piece of data to attribute. Binding the link to href attribute of a tag. Short cut :href="" ( below ) -->
  <a :href="link">Search Google</a>

  <p>Status = {{ status }}</p>
  <!-- <button v-on:click="toggleStatus">Change status</button> // v-on for events , short cut @click (below)-->
   <button @click="toggleStatus">Change status</button>

</template>

<style scoped>
  /* Css styling : we can scope styling to the specific component by saying scoped */

  h1{
    color: red;
  }
</style>
