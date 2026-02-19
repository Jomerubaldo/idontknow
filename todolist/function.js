const input = document.getElementById('inputTodo');
const button = document.getElementById('buttonTodoAdd');
const list = document.getElementById('listTodo');
const form = document.getElementById('todoForm');

button.addEventListener('click', task);

function task() {
  const value = input.value.trim();
  if (!value) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'You must write something first!',
      confirmButtonColor: 'rgba(43, 108, 238, 0.9)', // DOUBLE QUOTES
    });
    return;
  }
  const createdListElement = document.createElement('li');
  createdListElement.innerText = value;
  list.appendChild(createdListElement);

  input.value = '';
  input.focus();
}

// IMPLEMENT AFTER USER INPUT VALUE CAN USE ENTER IN KEYBOARD TO RENDER
form.addEventListener('submit', function (event) {
  event.preventDefault();
});
