let todoList = JSON.parse(localStorage.getItem('todoList')) || [];
function saveTodo() {
  localStorage.setItem('todoList', JSON.stringify(todoList));
}
function addTodo()
{
  const inputName=document.querySelector('.js-inputValue');
  const name=inputName.value;
  const inputDate=document.querySelector('.js-date');
  const date=inputDate.value;
  todoList.push(
    {
      name,
      date
    }
  );
  saveTodo();
  inputName.value='';
  inputDate.value='';
  renderTodo();

}
function renderTodo()
{
    let totalHtml='';
    todoList.forEach((todoObject,i)=>
    {
    let html=
    `
    <div>${todoObject.name}</div>
    <div>${todoObject.date}</div>
    <button onclick="todoList.splice(${i},1);
    saveTodo(); renderTodo();" class="deleteButton">delete</button>
    `
    totalHtml+=html;
    }
  );
 /*for(let i=0;i<todoList.length;i++)
 {
    let todoObject=todoList[i];
    let html=
    `
    <div>${todoObject.name}</div>
    <div>${todoObject.date}</div>
    <button onclick="todoList.splice(${i},1);
    renderTodo();" class="deleteButton">delete</button>
    `
    totalHtml+=html;
 }
    */
 document.querySelector('.js-todo-render').innerHTML=totalHtml;
}
renderTodo();