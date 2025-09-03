// ===== SISTEMA DE RESERVAS PARA BARBERÍA =====

// Configuración del número de WhatsApp
const WHATSAPP_NUMBER = "959279107"; // Número de WhatsApp de la barbería

// Variables globales
let pasoActual = 1;
let totalPasos = 6;
let reserva = {
    servicio: null,
    barbero: null,
    fecha: null,
    hora: null,
    nombre: null,
    telefono: null,
    email: null,
    precio: null
};

// Elementos del DOM
const modal = document.getElementById('modalReserva');
const btnSiguiente = document.getElementById('btnSiguiente');
const btnAnterior = document.getElementById('btnAnterior');
const btnConfirmar = document.getElementById('btnConfirmar');

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    inicializarModal();
    configurarFechaMinima();
});

// Función para abrir el modal
function abrirModalReserva() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    resetearReserva();
    mostrarPaso(1);
}

// Función para cerrar el modal
function cerrarModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    resetearReserva();
}

// Función para inicializar el modal
function inicializarModal() {
    // Event listeners para selección de servicios
    document.querySelectorAll('.servicio-option').forEach(option => {
        option.addEventListener('click', function() {
            seleccionarServicio(this);
        });
    });

    // Event listeners para selección de barberos
    document.querySelectorAll('.barbero-option').forEach(option => {
        option.addEventListener('click', function() {
            seleccionarBarbero(this);
        });
    });

    // Event listeners para selección de horas
    document.querySelectorAll('.hora-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            seleccionarHora(this);
        });
    });

    // Event listener para fecha
    document.getElementById('fechaReserva').addEventListener('change', function() {
        reserva.fecha = this.value;
        validarPasoActual();
    });

    // Event listeners para campos del formulario
    document.getElementById('nombreCliente').addEventListener('input', function() {
        reserva.nombre = this.value;
        validarPasoActual();
    });

    document.getElementById('telefonoCliente').addEventListener('input', function() {
        reserva.telefono = this.value;
        validarPasoActual();
    });

    document.getElementById('emailCliente').addEventListener('input', function() {
        reserva.email = this.value;
    });

    // Cerrar modal al hacer clic fuera de él
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            cerrarModal();
        }
    });
}

// Función para configurar fecha mínima (hoy)
function configurarFechaMinima() {
    const fechaInput = document.getElementById('fechaReserva');
    const hoy = new Date();
    const fechaMinima = hoy.toISOString().split('T')[0];
    fechaInput.min = fechaMinima;
}

// Función para seleccionar servicio
function seleccionarServicio(elemento) {
    // Remover selección anterior
    document.querySelectorAll('.servicio-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Seleccionar nuevo servicio
    elemento.classList.add('selected');
    reserva.servicio = elemento.dataset.servicio;
    reserva.precio = parseInt(elemento.dataset.precio);
    
    validarPasoActual();
}

// Función para seleccionar barbero
function seleccionarBarbero(elemento) {
    // Remover selección anterior
    document.querySelectorAll('.barbero-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Seleccionar nuevo barbero
    elemento.classList.add('selected');
    reserva.barbero = elemento.dataset.barbero;
    
    validarPasoActual();
}

// Función para seleccionar hora
function seleccionarHora(elemento) {
    // Remover selección anterior
    document.querySelectorAll('.hora-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Seleccionar nueva hora
    elemento.classList.add('selected');
    reserva.hora = elemento.dataset.hora;
    
    validarPasoActual();
}

// Función para mostrar un paso específico
function mostrarPaso(paso) {
    // Ocultar todos los pasos
    for (let i = 1; i <= totalPasos; i++) {
        const pasoElement = document.getElementById(`paso${i}`);
        if (pasoElement) {
            pasoElement.style.display = 'none';
        }
    }
    
    // Mostrar el paso actual
    const pasoActualElement = document.getElementById(`paso${paso}`);
    if (pasoActualElement) {
        pasoActualElement.style.display = 'block';
    }
    
    // Actualizar botones
    actualizarBotones();
    
    // Validar el paso actual
    validarPasoActual();
}

// Función para ir al siguiente paso
function pasoSiguiente() {
    if (validarPasoActual()) {
        if (pasoActual < totalPasos) {
            pasoActual++;
            mostrarPaso(pasoActual);
            
            // Si llegamos al último paso, actualizar el resumen
            if (pasoActual === totalPasos) {
                actualizarResumen();
            }
        }
    }
}

// Función para ir al paso anterior
function pasoAnterior() {
    if (pasoActual > 1) {
        pasoActual--;
        mostrarPaso(pasoActual);
    }
}

// Función para validar el paso actual
function validarPasoActual() {
    let esValido = false;
    
    switch (pasoActual) {
        case 1:
            esValido = reserva.servicio !== null;
            break;
        case 2:
            esValido = reserva.barbero !== null;
            break;
        case 3:
            esValido = reserva.fecha !== null && reserva.fecha !== '';
            break;
        case 4:
            esValido = reserva.hora !== null;
            break;
        case 5:
            esValido = reserva.nombre && reserva.nombre.trim() !== '' && 
                      reserva.telefono && reserva.telefono.trim() !== '';
            break;
        default:
            esValido = true;
    }
    
    // Habilitar/deshabilitar botón siguiente
    btnSiguiente.disabled = !esValido;
    btnSiguiente.style.opacity = esValido ? '1' : '0.5';
    
    return esValido;
}

// Función para actualizar botones
function actualizarBotones() {
    // Botón anterior
    if (pasoActual === 1) {
        btnAnterior.style.display = 'none';
    } else {
        btnAnterior.style.display = 'inline-block';
    }
    
    // Botón siguiente/confirmar
    if (pasoActual === totalPasos) {
        btnSiguiente.style.display = 'none';
        btnConfirmar.style.display = 'inline-block';
    } else {
        btnSiguiente.style.display = 'inline-block';
        btnConfirmar.style.display = 'none';
    }
}

// Función para actualizar el resumen
function actualizarResumen() {
    document.getElementById('resumenServicio').textContent = reserva.servicio;
    document.getElementById('resumenBarbero').textContent = reserva.barbero;
    document.getElementById('resumenFecha').textContent = formatearFecha(reserva.fecha);
    document.getElementById('resumenHora').textContent = reserva.hora;
    document.getElementById('resumenNombre').textContent = reserva.nombre;
    document.getElementById('resumenTelefono').textContent = reserva.telefono;
    document.getElementById('resumenEmail').textContent = reserva.email || 'No especificado';
    document.getElementById('resumenPrecio').textContent = formatearPrecio(reserva.precio);
}

// Función para formatear fecha
function formatearFecha(fecha) {
    if (!fecha) return '';
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fecha).toLocaleDateString('es-ES', opciones);
}

// Función para formatear precio
function formatearPrecio(precio) {
    if (!precio) return '0';
    return precio.toLocaleString('es-CL');
}

// Función para confirmar la reserva
function confirmarReserva() {
    // Crear mensaje para WhatsApp
    const mensaje = `Hola, quiero confirmar mi reserva:
- Servicio: ${reserva.servicio}
- Barbero: ${reserva.barbero}
- Fecha: ${formatearFecha(reserva.fecha)}
- Hora: ${reserva.hora}
- Nombre: ${reserva.nombre}
- Teléfono: ${reserva.telefono}
- Correo: ${reserva.email || 'No especificado'}
- Precio: $${formatearPrecio(reserva.precio)}`;

    // Codificar el mensaje para la URL
    const mensajeCodificado = encodeURIComponent(mensaje);
    
    // Crear enlace de WhatsApp
    const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;
    
    // Abrir WhatsApp
    window.open(urlWhatsApp, '_blank');
    
    // Cerrar el modal
    cerrarModal();
    
    // Mostrar mensaje de confirmación
    mostrarMensajeExito();
}

// Función para mostrar mensaje de éxito
function mostrarMensajeExito() {
    // Crear elemento de mensaje
    const mensaje = document.createElement('div');
    mensaje.className = 'mensaje-exito';
    mensaje.innerHTML = `
        <div class="mensaje-contenido">
            <i class="fas fa-check-circle"></i>
            <h3>¡Reserva enviada!</h3>
            <p>Tu solicitud ha sido enviada a WhatsApp. Te contactaremos pronto para confirmar.</p>
        </div>
    `;
    
    // Agregar estilos
    mensaje.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.5s ease;
    `;
    
    // Agregar al body
    document.body.appendChild(mensaje);
    
    // Remover después de 5 segundos
    setTimeout(() => {
        mensaje.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(mensaje);
        }, 500);
    }, 5000);
}

// Función para resetear la reserva
function resetearReserva() {
    pasoActual = 1;
    reserva = {
        servicio: null,
        barbero: null,
        fecha: null,
        hora: null,
        nombre: null,
        telefono: null,
        email: null,
        precio: null
    };
    
    // Limpiar selecciones visuales
    document.querySelectorAll('.servicio-option, .barbero-option, .hora-btn').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Limpiar formulario
    document.getElementById('fechaReserva').value = '';
    document.getElementById('nombreCliente').value = '';
    document.getElementById('telefonoCliente').value = '';
    document.getElementById('emailCliente').value = '';
    
    // Mostrar primer paso
    mostrarPaso(1);
}

// Agregar estilos CSS para las animaciones de los mensajes
const estilosAnimacion = document.createElement('style');
estilosAnimacion.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(estilosAnimacion);
