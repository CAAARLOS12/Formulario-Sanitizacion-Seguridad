document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formulario');
    const campos = document.querySelectorAll('#formulario input');

    const mensajesError = {
        email: {
            valueMissing: "El correo electrónico es obligatorio.",
            typeMismatch: "Por favor, introduce un formato de correo electrónico válido (ej: usuario@dominio.com)."
        },
        nombre: {
            valueMissing: "El nombre es obligatorio.",
            patternMismatch: "El nombre solo debe contener letras mayúsculas y minúsculas."
        },
        edad: {
            valueMissing: "La edad es obligatoria.",
            typeMismatch: "La edad debe ser un número.",
            rangeUnderflow: "La edad mínima es 1 año.",
            rangeOverflow: "La edad máxima es 150 años."
        },
        telefono: {
            valueMissing: "El teléfono es obligatorio.",
            patternMismatch: "El teléfono debe contener solo dígitos numéricos (8 a 10)."
        },
        fecha: {
            valueMissing: "La fecha es obligatoria.",
            typeMismatch: "Por favor, usa el formato de fecha correcto (AAAA-MM-DD) y solo números."
        }
    };

    function mostrarError(input, errorElement) {
        if (input.validity.valid) {
            errorElement.textContent = "";
            input.parentElement.classList.remove('invalido');
            return;
        }

        const errores = mensajesError[input.name];
        
        for (let error in errores) {
            if (input.validity[error]) {
                errorElement.textContent = errores[error];
                input.parentElement.classList.add('invalido');
                return;
            }
        }
        errorElement.textContent = "Error de formato. Por favor, verifica el campo.";
        input.parentElement.classList.add('invalido');
    }

    campos.forEach(input => {
        const errorElement = input.nextElementSibling;
        
        input.addEventListener('input', () => {
            mostrarError(input, errorElement);
        });

        input.addEventListener('blur', () => {
            mostrarError(input, errorElement);
        });
    });

    form.addEventListener('submit', (e) => {
        let esValido = true;
        
        campos.forEach(input => {
            const errorElement = input.nextElementSibling;
            mostrarError(input, errorElement);

            if (!input.validity.valid) {
                esValido = false;
            }
        });

        if (!esValido) {
            e.preventDefault();
        } else {
            alert('Formulario enviado con éxito!');
        }
    });
});