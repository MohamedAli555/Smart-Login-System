document.getElementById('box').innerHTML = `<h1 class="mb-4 text-info">Welcome ${localStorage.getItem('username')}</h1>`
let logOutBtn = document.getElementById('logout')
function logout(){
    localStorage.removeItem('username');
}

logOutBtn.addEventListener('click' , logout);
