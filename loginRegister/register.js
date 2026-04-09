
let formRegister = document.getElementById("form-register");//Busca en el HTML el formulario que tiene id="form-register" y lo guarda en la variable formRegister.
if (formRegister) {   //Comprueba si ese formulario existe en la página.
  formRegister.addEventListener("submit", function (e) { //Espera a que el usuario envíe el formulario.
    e.preventDefault();//Así podés validar datos y manejar todo con JavaScript sin que la página se recargue.
    let name = document.getElementById("name").value.trim();
    let lastname = document.getElementById("lastname").value.trim();
    let username = document.getElementById("username").value.trim();//Busca cada input del formulario y guarda lo que escribió el usuario en variables
    let email = document.getElementById("email").value.trim();      //trim: Saca espacios vacíos al principio y al final.
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("register-message");//Busca el párrafo o elemento donde se van a mostrar mensajes de error o éxito.

      if (name == "" || lastname == "" || username == "" || email == "" || password == "") {//Revisa si alguno de los campos obligatorios quedó vacío.
        message.innerText = "Complete all fields";
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {//Comprueba que el email contenga @ y .
        message.innerText = "Invalid email";
        return;
      }

      if (password.length < 8) { //Verifica que la contraseña tenga como mínimo 6 caracteres.
        message.innerText = "Password must have at least 8 characters";
        return;
      }

    let users = JSON.parse(localStorage.getItem("users")) || [];//trae el dato de users, parse a array y usa un array vacío si todavía no hay usuarios guardados
    let existingUser = users.find(function (user) {//Recorre el array de usuarios y busca uno que tenga el mismo email.si encuentra uno → devuelve ese usuario, si no encuentra → devuelve undefined
      return user.email == email;
    });

      if (existingUser) {//Si ya encontró un usuario con ese email, muestra error.
        message.innerText = "This email is already registered";
        return;
      }

    let newUser = {//Crea un objeto nuevo con todos los datos del usuario.
      id: users.length + 1, //Le da al usuario un id según la cantidad actual de usuarios.
      name: name,
      lastname: lastname,
      username: username,
      email: email,
      password: password
    };

    users.push(newUser);//Agrega el nuevo objeto usuario al final del array.
    localStorage.setItem("users", JSON.stringify(users));//Guarda otra vez todo el array de usuarios en localStorage.
    message.innerText = "User registered successfully";//Le informa al usuario que el registro salió bien.

    setTimeout(function () { //Espera 1000 milisegundos, o sea 1 segundo, y después lleva al login.
      window.location.href = "index.html";
    }, 1000);
  });
}