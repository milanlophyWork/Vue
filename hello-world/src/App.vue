<script setup> // Composition API shortcut , setup fn inside script tag
  import { onMounted, ref } from 'vue';

  const name = ref('Milan Lophy')
  const status = ref(true)
  const tasks = ref(['task1','task2','task3'])
  const newTask = ref('') 
  const toggleStatus = ()=>{
    status.value = !status.value
  }

  const addTask = ()=>{
    if(newTask.value.trim() !== ''){
      tasks.value.push(newTask.value)
      newTask.value=''
    }
  }

  const deleteTask = (index)=>{
    tasks.value.splice(index, 1) // deleting 1 task starting from  given index
  }

  // using lifecycle methods , import it first
  onMounted(async ()=> {
    try{
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=15')
      const data = await response.json()
      tasks.value = data.map(task => task.title) // data is object so use map
    }catch(error){
      console.log('Error fetching data')
    }
  })
</script>

<template>
  <h1>{{ name }}</h1>
  <p v-if="status">User is Active</p>
  <p v-else>User not found</p>

  <!-- <form v-on:submit="addTask"></form> shortcut use @submit [.prevent is for preventing the default behaviour]-->
   <form @submit.prevent="addTask">
    <label for="newTask">Add Task: </label>
    <input type="text" id="newTask" name="newTask" v-model="newTask"> <!-- binding a piece of data to input using v-model directive -->
    <button @click="addTask" type="submit">Submit</button>
   </form>

   <h3>Tasks:</h3>

   <ul>
    <li v-for="(task, index) in tasks">
      <span>
        {{ task }}
      </span>
      <button @click="deleteTask(index)">Delete</button> <!--Passing index to know which task is to be deleted-->
    </li>
   </ul>

  <button @click="toggleStatus">Change Status</button>
</template>

<style scoped>
 
</style>
