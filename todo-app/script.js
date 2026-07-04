const input = document.getElementById("user-task");
const addButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");



 function init(){
 input.addEventListener('keypress',handleEnterKey);
 addButton.addEventListener('click',addTaskInList);
 taskList.addEventListener('click',handleTaskActions);
 }


  function handleTaskActions(event){
      // const li = document.querySelector('.delete');
    const li = event.target.closest('li');
    if(!li) return;
  if(event.target.classList.contains('delete-button')){
    deleteTask(li);
  }
   else if(event.target.classList.contains('edit-button')){
     editTask(li);
    }
     else if(event.target.classList.contains('task-text')){
      markDone(li);
     }
  }
     
  function deleteTask(li){
    li.remove();
  }

  function editTask(li){
    if(li.classList.contains('completed')){
      alert("you can't edit a completed task");
      return;
    }
    const span = document.querySelector('.task-text');
      const input = document.createElement('input');
      input.type = "text";
      input.value = span.textContent;
      input.className = "edit-input";
      // input.name ='inputName';

      li.replaceChild(input,span);
      input.focus();
      input.select();
       console.log(li);
      input.addEventListener('blur',()=>{
        span.textContent = input.value.trim() || span.textContent;
        li.replaceChild(span,input);
      
      });

      input.addEventListener('keypress',()=> {
        if(event.key === "Enter"){
           input.blur();
        }
      });
     
  }
 
  function markDone(li){
    li.classList.toggle('completed');
     li.classList.toggle('incompleted');
  }


function handleEnterKey(){
  if(event.key === 'Enter'){
     addTaskInList();
}
}
function addTaskInList(){
    
    const taskText = input.value.trim();
    if(taskText === ""){
      alert("Task cannot be empty!");
      input.focus();
      return;
    }

    const newList = document.createElement('li');
    newList.classList.add('incompleted');

    const deleteButton = document.createElement('button');
    deleteButton.textContent = '❌';
    deleteButton.classList.add('delete-button');

    const editButton = document.createElement('button');
    editButton.classList.add('edit-button');
    editButton.textContent = '✏️';

    const spanText = document.createElement('span');
    spanText.classList.add('task-text');
    spanText.textContent = input.value;
    
    newList.appendChild(spanText);
    newList.appendChild(deleteButton);
    newList.appendChild(editButton);

    if(taskList.firstChild == ""){
        taskList.appendChild(newList);

    }
    else{
        taskList.insertBefore(newList ,taskList.firstChild);
    }

      input.value = "";
      input.focus();

}

init();

