// Selecting HTML elements

const taskInput=document.getElementById('task-input');
const addButton=document.getElementById('add-task');
const taskList=document.getElementById('task-list');
const successMessage=document.getElementById('success-message');
const totalTasks=document.getElementById('total-tasks');

addButton.addEventListener('click', function() {
    const task=taskInput.value.trim();

    if(task=='') {
        alert('Please enter a task!');
        return;
    }

    const newTask=document.createElement('li');
    newTask.textContent=task;

    taskList.appendChild(newTask);

    taskInput.value='';

    successMessage.textContent='Task added successfully!';

    setTimeout(function() {
        successMessage.textContent='';
    }, 2000);

    totalTasks.textContent=taskList.children.length;
});

taskInput.addEventListener('keydown', function(event) {
    if(event.key=='Enter') {
        addButton.click();
    }
})