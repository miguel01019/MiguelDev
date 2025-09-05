// Array de proyectos
const proyectos = [
    {
        imagen: 'proyecto2.png',
        titulo: 'Tienda Online',
        descripcion: 'E-commerce completo con sistema de pagos',
        url: 'https://shinygirl.infinityfreeapp.com/'
    },
    {
        imagen: 'proyecto1.png',
        titulo: 'Sitio Web Profesional',
        descripcion: 'sitio web basico',
        url: 'https://elrincondelgranoo.vercel.app/'
    }
];

// Función para cargar proyectos
function cargarProyectos() {
    const proyectosGrid = document.querySelector('.proyectos-grid');
    if (!proyectosGrid) return;

    proyectosGrid.innerHTML = proyectos.map(proyecto => `
        <div class="proyecto-card animate-on-scroll">
            <div class="proyecto-image">
                <img src="${proyecto.imagen}" alt="${proyecto.titulo}">
                <div class="proyecto-overlay">
                    <div class="proyecto-info">
                        <h3>${proyecto.titulo}</h3>
                        <p>${proyecto.descripcion}</p>
                        <a href="${proyecto.url}" class="btn btn-outline">Ver Proyecto</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Funciones de utilidad
function showError(element, message) {
    element.classList.add('invalid');
    element.classList.remove('valid');

    let errorElement = element.parentElement.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        element.parentElement.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

function validateField(element) {
    const errorElement = element.parentElement.querySelector('.error-message');
    
    if (element.required && !element.value.trim()) {
        showError(element, 'Este campo es requerido');
        return false;
    } else if (element.type === 'email' && element.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(element.value)) {
            showError(element, 'Email inválido');
            return false;
        }
    }
    
    element.classList.add('valid');
    element.classList.remove('invalid');
    if (errorElement) errorElement.remove();
    return true;
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }, 100);
}

// Manejo del formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const enviarBtn = document.getElementById('enviarBtn');
            const mensajeEstado = document.getElementById('mensajeEstado');
            
            // Deshabilitar botón y mostrar estado
            enviarBtn.disabled = true;
            enviarBtn.innerHTML = `
                <span>Enviando...</span>
                <div class="loader" style="display: inline-block;"></div>
            `;
            mensajeEstado.innerHTML = '';

            try {
                const formData = new FormData(this);
                
                const response = await fetch('enviar_correo.php', {
                    method: 'POST',
                    body: formData
                });

                const data = await response.text();
                console.log('Respuesta:', data);

                if (data.includes('success')) {
                    mensajeEstado.innerHTML = '<p style="color: green;">¡Mensaje enviado con éxito!</p>';
                    contactForm.reset();
                    setTimeout(() => {
                        window.location.href = 'gracias.html';
                    }, 1500);
                } else {
                    throw new Error(data);
                }
            } catch (error) {
                console.error('Error:', error);
                mensajeEstado.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
                
                // Restaurar botón
                enviarBtn.disabled = false;
                enviarBtn.innerHTML = 'Enviar Mensaje';
            }
        });
    }
});
