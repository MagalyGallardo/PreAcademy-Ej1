
let formLogin = document.getElementById("form-login"); //busca en el id y lo guarda en formLogin p/trabajar con eso en js
  if (formLogin) {     //Verifica si existe porque hay varios htmls                                //DOM: getElementById
    formLogin.addEventListener("submit", function (e) {  //Escucha al submit y ejecuta la función
      e.preventDefault(); //evita que la pagina se recargue y se pueda validar primero
      let email = document.getElementById("email").value.trim();
      let password = document.getElementById("password").value.trim();//toma los datos (con trim saca los espacios adelante y atras) y los guarda en las variables
      let message = document.getElementById("login-message"); //Buscar el lugar donde mostrar mensajes
        if (email == "" || password == "") {  //Valida campos vacíos
          message.innerText = "Complete all fields";
          return;
        }

      let users = JSON.parse(localStorage.getItem("users")) || []; //Leer usuarios guardados en localStorage
      let foundUser = users.find(function (user) {                 //guarda como string y parse lo convierte en un array
        return user.email == email && user.password == password;//Buscar si existe un usuario con ese email y contraseña
      });
        if (!foundUser) {          //Validar si no se encontró usuario
          message.innerText = "Incorrect email or password";
          return;
        }
      localStorage.setItem("loggedUser", JSON.stringify(foundUser));//Guardar al usuario logueado
      window.location.href = "welcome.html";//Redirigir a welcome.html
    });
}


let welcomeText = document.getElementById("welcome-text");//Buscar el texto de bienvenida
  if (welcomeText) {  //Verificar si ese elemento existe
    let loggedUser = JSON.parse(localStorage.getItem("loggedUser"));//Recuperar el usuario logueado
      if (loggedUser) {
        welcomeText.innerText = "Hello " + loggedUser.name + " " + loggedUser.lastname;//Si hay un usuario logueado, muestra un saludo con su nombre y apellido.
      } else {
        window.location.href = "index.html";//Redirigir al login si no hay sesión. Si no hay usuario guardado en loggedUser, lo manda de vuelta al login.
      }
  }

let logoutBtn = document.getElementById("logout-btn");//Buscar el botón de logout
  if (logoutBtn) { //Verificar si el botón existe. Comprueba que estemos en la página donde existe ese botón.
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("loggedUser"); //Elimina del localStorage al usuario que estaba logueado. Cerrar Sesión.
      window.location.href = "index.html"; //Volver al login
    });
  }