<script>
 
  // javascript/Logic : <script setup> setup cannot have es module exports 
  export default {
    setup(){
      const name = 'Milan Lophy'
      const status = true
      const isLogin = 'login'
      const tasks = ['task1', 'task2', 'task3']
      const link = 'https://google.com'
      const toggleStatus= () =>{
        status = !status
      }
    }
  }
</script>

<template>
  <h1>Hello {{ name }}</h1>
  <p v-if="status">User is active</p>
  <p v-else>User not found</p>

  <p v-if="isLogin==='login'">Login successful</p>
  <p v-else-if="isLogin==='sign in'">please sign in to continue</p>
  <p v-else>Register</p>

  <h3>Tasks :</h3>
  <ul>
    <li v-for="task in tasks" :key="task">{{ task }}</li>
  </ul>

  <a :href="link">Search Google</a>

  <p>Status = {{ status }}</p>
  <button @click="toggleStatus">Change Status</button>

</template>

<style scoped>
 
</style>
