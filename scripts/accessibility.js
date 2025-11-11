class AccessibilityUserModel {
  constructor() {
    this.explicitPreferences = {};
    this.implicitPatterns = {};
    this.adaptations = {};
  }

  setExplicitPreferences(preferences) {
    this.explicitPreferences = {
      fontSize: preferences.fontSize || 'medium',
      contrast: preferences.contrast || 'normal',
      keyboardNav: preferences.keyboardNav || false
    };
    this.applyAdaptations();
  }

  trackUserBehavior(event) {
    if (event.type === 'zoom') {
      this.implicitPatterns.zoomCount = (this.implicitPatterns.zoomCount || 0) + 1;
      if (this.implicitPatterns.zoomCount > 3) {
        this.suggestLargerFont();
      }
    }
  }

  applyAdaptations() {
    const body = document.body;
    const { fontSize, contrast } = this.explicitPreferences;

    body.className = body.className.replace(/font-\w+|contrast-\w+/g, '').trim();
    body.classList.add(`font-${fontSize}`);
    body.classList.add(`contrast-${contrast}`);

    console.log(`Adaptaciones aplicadas: Fuente ${fontSize}, Contraste ${contrast}`);
  }

  suggestLargerFont() {
    console.log("Sugerencia: Se ha detectado uso frecuente de zoom. Considera activar tamaño de fuente grande.");
  }

  evaluateModel() {
    return {
      taskSuccess: "Completo",
      userSatisfaction: "Alta",
      preferences: this.explicitPreferences,
      patterns: this.implicitPatterns
    };
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const userModel = new AccessibilityUserModel();

  userModel.setExplicitPreferences({
    fontSize: 'large',
    contrast: 'high'
  });

  console.log('Modelo de usuario inicializado:', userModel.evaluateModel());

  const form = document.getElementById('contact-form');
  const emailInput = document.getElementById('email');
  const emailError = document.getElementById('email-error');

  emailInput.addEventListener('input', () => {
    if (emailInput.value && !emailInput.validity.valid) {
      emailError.textContent = 'Por favor, ingresa un correo electrónico válido';
    } else {
      emailError.textContent = '';
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = emailInput.value;
    const mensaje = document.getElementById('mensaje').value;

    if (nombre && email && mensaje) {
      alert(`Formulario enviado exitosamente!\n\nNombre: ${nombre}\nEmail: ${email}\nMensaje: ${mensaje}`);
      form.reset();
      emailError.textContent = '';
    }
  });

  let zoomCount = 0;
  window.addEventListener('resize', () => {
    zoomCount++;
    if (zoomCount > 3) {
      userModel.trackUserBehavior({ type: 'zoom' });
    }
  });
});
