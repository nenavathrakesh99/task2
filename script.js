
const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');


addButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task');
        return;
    }

    
    const taskItem = document.createElement('li');
    
    
    taskItem.textContent = taskText;
    
    
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.classList.add('remove-btn');
    
    
    removeButton.addEventListener('click', () => {
        taskItem.remove();
    });

    
    taskItem.appendChild(removeButton);

    
    taskItem.addEventListener('click', () => {
        taskItem.classList.toggle('completed');
    });

    
    taskList.appendChild(taskItem);

    
    taskInput.value = '';
});
