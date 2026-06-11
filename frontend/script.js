const API_URL = "http://localhost:3000/api";

// 1. REGISTRO
async function register() {
    const correo = document.getElementById("registerCorreo").value;
    const pasword = document.getElementById("registerpasword").value;

    const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, pasword })
    });

    const data = await response.json();
    alert(data.message);
}

// 2. INICIO DE SESIÓN
async function login() {
    const correo = document.getElementById("loginCorreo").value;
    const pasword = document.getElementById("loginpasword").value;

    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, pasword })
    });

    const data = await response.json();

    if (response.ok) {
        alert(data.message);
        // Guardamos el token en el navegador
        localStorage.setItem('token', data.token); 
        
        // Ocultamos el login y mostramos el dashboard
        document.getElementById("auth-section").style.display = "none";
        document.getElementById("dashboard-section").style.display = "block";
        
        // Cargamos las tareas del usuario
        loadTasks(); 
    } else {
        alert(data.message); // Si falla la contraseña o no existe
    }
}

// 3. CERRAR SESIÓN
function logout() {
    localStorage.removeItem('token'); // Borramos el token
    document.getElementById("auth-section").style.display = "block";
    document.getElementById("dashboard-section").style.display = "none";
}

// 4. CREAR UNA TAREA
async function createTask() {
    const titulo = document.getElementById("taskTitle").value;
    const token = localStorage.getItem('token'); // Recuperamos el token

    const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}` // Enviamos el token al middleware
        },
        body: JSON.stringify({ titulo })
    });

    const data = await response.json();
    if (response.ok) {
        document.getElementById("taskTitle").value = ""; // Limpiamos el input
        loadTasks(); // Recargamos la lista
    } else {
        alert(data.message);
    }
}

// 5. CARGAR LAS TAREAS
async function loadTasks() {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_URL}/tasks`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}` // Enviamos el token al middleware
        }
    });

    const tasks = await response.json();
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = ""; // Limpiamos la lista antes de llenarla

    // Recorremos el arreglo de tareas y las agregamos al HTML
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.titulo;
        taskList.appendChild(li);
    });
}