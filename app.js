// function signUp(){
//     var email = document.getElementById("email").value
//     var password = document.getElementById("password").value
//     if(email==""||password==""){
//         Toastify({
//   text: "please enter vaid email and password",
//   duration: 3000,
//   destination: "https://github.com/apvarun/toastify-js",
//   newWindow: true,
//   close: true,
//   gravity: "bottom", // `top` or `bottom`
//   position: "center", // `left`, `center` or `right`
//   stopOnFocus: true, // Prevents dismissing of toast on hover
//   style: {
//     background: "linear-gradient(to right, #1b3f3bff, #6d8348ff)",
//   },
//   onClick: function(){} // Callback after click
// }).showToast();
//     }
//     else{
//         const auth = firebase.auth()
//         auth.createUserWithEmailAndPassword(email,password)
//         .then(() => {
//             console.log(userData.user.uid)
//         })
//         .catch((e)=>{
//             console.log(e)
//         })
//     }
// }
// function login(){
//     var email = document.getElementById("email").value
//     var password = document.getElementById("password").value
//     if(email==""||password==""){
//         Toastify({
//   text: "please enter vaid email and password",
//   duration: 3000,
//   destination: "https://github.com/apvarun/toastify-js",
//   newWindow: true,
//   close: true,
//   gravity: "bottom", // `top` or `bottom`
//   position: "center", // `left`, `center` or `right`
//   stopOnFocus: true, // Prevents dismissing of toast on hover
//   style: {
//     background: "linear-gradient(to right, #1b3f3bff, #6d8348ff)",
//   },
//   onClick: function(){} // Callback after click
// }).showToast();
//     }
//     else{
//         const auth = firebase.auth()
//         auth.signInUserWithEmailAndPassword(email,password)
//         .then(() => {
//             console.log(userData.user.uid)
//         })
//         .catch((e)=>{
//             console.log(e)
//         })
//     }
// }
function SignUp() {
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  if (email == "" || password == "") {
    alert("Enter Email or password");
  } else {
    const auth = firebase.auth();

    auth.createUserWithEmailAndPassword(email, password)
      .then((userData) => {
        console.log(userData.user.uid) // result => user =>data return  
      })
      .catch((e) => {
        console.log(e)
      });
  }

}

function Login() {
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  if (email == "" || password == "") {
    alert("Enter Email or password");
  } else {
    const auth = firebase.auth();

    auth.signInWithEmailAndPassword(email, password)
      .then((userData) => {
        console.log(userData.user.uid) // result => user =>data return 
        // window.location.href=" 
      })
      .catch((e) => {
        console.log(e)
      });
  }

}