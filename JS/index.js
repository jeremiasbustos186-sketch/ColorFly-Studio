document.addEventListener("DOMContentLoaded", () => {
    
    // ---CAPTURA DE ELEMENTOS DEL DOM ---
    const sizeButtons = document.querySelectorAll(".btn-size");
    const generateBtn = document.getElementById("generate-btn");
    const paletteContainer = document.getElementById("palette-container");
    
    //contenedor de notificaciones (Toast) por si no está en el HTML
    let toastContainer = document.getElementById("toast-container");
    if (!toastContainer) {
        toastContainer = document.createElement("div");
        toastContainer.id = "toast-container";
        toastContainer.classList.add("toast-container");
        document.body.appendChild(toastContainer);
    }

    let selectedSize = 6; // Tamaño por defecto
    let currentColors = []; // Guardará objetos: { color: '#ffffff', locked: false }

    // ---LÓGICA DE LOS BOTONES DE TAMAÑO ---
    sizeButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            sizeButtons.forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            selectedSize = parseInt(e.target.value);
        });
    });

    // ---FUNCIÓN PARA REDIBUJAR LA PALETA (Render) ---
    const renderPalette = () => {
        paletteContainer.innerHTML = ""; // Limpiamos contenedor

        currentColors.forEach((colorObj) => {
            // tarjeta contenedora
            const colorBox = document.createElement("div");
            colorBox.classList.add("color-box");
            colorBox.style.backgroundColor = colorObj.color;
            
            if (colorObj.locked) {
                colorBox.classList.add("locked");
            }

            // Botón de Bloqueo (Candado)
            const lockBtn = document.createElement("button");
            lockBtn.classList.add("lock-btn");
            lockBtn.type = "button";
            lockBtn.innerHTML = colorObj.locked ? "🔒" : "🔓";
            lockBtn.title = colorObj.locked ? "Desbloquear color" : "Bloquear color";
            
            // Evento para bloquear/desbloquear
            lockBtn.addEventListener("click", (e) => {
                e.stopPropagation(); // Evita que al clickear el candado se dispare la copia del color
                colorObj.locked = !colorObj.locked;
                renderPalette(); // Redibujamos para refrescar el ícono de candado
            });

            // Texto con el código de color
            const colorText = document.createElement("span");
            colorText.classList.add("color-code");
            colorText.textContent = colorObj.color;

            // Evento para Copiar al portapapeles al clickear la tarjeta
            colorBox.addEventListener("click", () => {
                navigator.clipboard.writeText(colorObj.color).then(() => {
                    mostrarToast(`¡Copiado: ${colorObj.color}!`);
                });
            });

            // Ensamblamos los elementos dentro de la tarjeta
            colorBox.appendChild(lockBtn);
            colorBox.appendChild(colorText);
            paletteContainer.appendChild(colorBox);
        });
    };

    // ---LÓGICA DEL BOTÓN "GENERAR PALETA"---
    generateBtn.addEventListener("click", () => {
        const selectedFormat = document.querySelector('input[name="format"]:checked').value;
        
        // Si el usuario achicó el tamaño (ej. de 9 a 6), recortamos los excedentes del array
        if (currentColors.length > selectedSize) {
            currentColors = currentColors.slice(0, selectedSize);
        }

        // Recorremos según el tamaño seleccionado
        for (let i = 0; i < selectedSize; i++) {
            if (!currentColors[i]) {
                // Si el slot está vacío (porque es la primera vez o aumentamos el tamaño)
                currentColors[i] = { color: generarColor(selectedFormat), locked: false };
            } else if (!currentColors[i].locked) {
                // Si ya existía pero NO está bloqueado, generamos un color nuevo
                currentColors[i].color = generarColor(selectedFormat);
            }
            // Si currentColors[i].locked es true, no hace nada (mantiene su color actual)
        }

        renderPalette(); // Dibujamos los cambios en pantalla
    });

    // --- 5. FUNCIONES AUXILIARES ---
    const generarColor = (formato) => {
        if (formato === "hex") {
            const hex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
            return `#${hex}`.toUpperCase();
        } else {
            const h = Math.floor(Math.random() * 360);
            const s = Math.floor(Math.random() * 100) + "%";
            const l = Math.floor(Math.random() * 100) + "%";
            return `hsl(${h}, ${s}, ${l})`;
        }
    };

    const mostrarToast = (mensaje) => {
        const toast = document.createElement("div");
        toast.classList.add("toast");
        toast.textContent = mensaje;

        toastContainer.appendChild(toast);

        setTimeout(() => toast.classList.add("show"), 10);

        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 300);
        }, 2200);
    };

    // Generamos una paleta inicial automática al abrir la app
    generateBtn.click();
});