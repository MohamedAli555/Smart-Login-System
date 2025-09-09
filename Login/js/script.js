let user = []
user = JSON.parse(localStorage.getItem('user'))
let signInEmail = document.getElementById('signEmail')
let signInPassword = document.getElementById('signPassword')
document.getElementById('login').addEventListener('click',function(){
    if(signInEmail.value == '' || signInPassword.value == ''){
        document.getElementById('message').innerHTML = `<p class = "text-danger" >All inputs is required</p>`
    }else{
        checkUser()
    }
})
function checkUser(){
    for(let i=0 ; i<user.length ; i++){
        if(signInEmail.value == user[i].email && signInPassword.value == user[i].password){
            let username = user[i].name
            localStorage.setItem('username' , username)
            location.href = '../Home/index.html'
        }else{
            document.getElementById('message').innerHTML = `<p class = "text-danger" >Incorrect email or password</p>`
        }
    }
}