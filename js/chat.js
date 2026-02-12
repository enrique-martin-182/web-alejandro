document.addEventListener('DOMContentLoaded', () => {
    // Configuration (Following 'Constructor de Chatbots' Skill - Persona Definition)
    const config = {
        botName: "Asistente de Alejandro", // More personal than "Asistente Virtual"
        welcomeMessage: "Hola. Soy el asistente de Alejandro. Estoy aquí para resolver tus dudas sobre terapias, metodología o cómo agendar una cita. ¿En qué puedo ayudarte?"
    };

    // DOM Elements
    const chatWidget = document.createElement('div');
    chatWidget.className = 'chat-widget-container';

    chatWidget.innerHTML = `
        <div class="chat-window">
            <div class="chat-header">
                <span>${config.botName}</span>
                <button class="chat-close-btn"><i class="fas fa-times"></i></button>
            </div>
            <div class="chat-messages" id="chat-messages">
                <div class="message bot">${config.welcomeMessage}</div>
            </div>
            <div class="chat-input-area">
                <input type="text" id="chat-input" placeholder="Escribe tu mensaje...">
                <button id="chat-send-btn"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
        <button class="chat-toggle-btn">
            <i class="fas fa-comment"></i>
        </button>
    `;

    document.body.appendChild(chatWidget);

    // Event Listeners
    const toggleBtn = chatWidget.querySelector('.chat-toggle-btn');
    const closeBtn = chatWidget.querySelector('.chat-close-btn');
    const chatWindow = chatWidget.querySelector('.chat-window');
    const input = chatWidget.querySelector('#chat-input');
    const sendBtn = chatWidget.querySelector('#chat-send-btn');
    const messagesContainer = chatWidget.querySelector('#chat-messages');

    // Toggle Chat
    function toggleChat() {
        chatWindow.classList.toggle('open');
        const icon = toggleBtn.querySelector('i');
        if (chatWindow.classList.contains('open')) {
            icon.classList.remove('fa-comment');
            icon.classList.add('fa-times');
            input.focus();
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-comment');
        }
    }

    toggleBtn.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', () => {
        chatWindow.classList.remove('open');
        toggleBtn.querySelector('i').classList.remove('fa-times');
        toggleBtn.querySelector('i').classList.add('fa-comment');
    });

    // --- Helper Functions ---

    // 1. Text Normalization (Remove accents, lowercase)
    function normalizeText(text) {
        return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    // 2. Typing Indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = '<span></span><span></span><span></span>';
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function hideTypingIndicator() {
        const indicator = messagesContainer.querySelector('#typing-indicator');
        if (indicator) indicator.remove();
    }

    // 3. Render Suggestions
    function renderSuggestions(options) {
        // Remove existing suggestions if any
        const existingContainer = chatWidget.querySelector('.suggestions-container');
        if (existingContainer) existingContainer.remove();

        const container = document.createElement('div');
        container.className = 'suggestions-container';

        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'suggestion-chip';
            btn.textContent = opt;
            btn.addEventListener('click', () => {
                input.value = opt;
                sendMessage();
            });
            container.appendChild(btn);
        });

        // Insert before input area
        chatWindow.insertBefore(container, chatWidget.querySelector('.chat-input-area'));
    }

    // Initialize Suggestions
    // Wait slightly to ensure it renders correctly
    setTimeout(() => {
        renderSuggestions(["Precios", "Ubicación", "Ansiedad", "Pedir Cita"]);
    }, 500);

    // --- Enhanced Send Logic ---
    function sendMessage() {
        const text = input.value.trim();
        if (text) {
            addMessage(text, 'user');
            input.value = '';

            // Hide suggestions temporarily
            const suggestions = chatWidget.querySelector('.suggestions-container');
            if (suggestions) suggestions.style.display = 'none';

            // Show Typing Indicator
            showTypingIndicator();

            // Simulate Network/Processing Delay
            setTimeout(() => {
                hideTypingIndicator();
                const response = getBotResponse(text);
                addMessage(response, 'bot');

                // Re-show relevant suggestions? Or default ones?
                if (suggestions) suggestions.style.display = 'flex';
            }, 1200);
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Helper: Add Message
    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        msgDiv.textContent = text;
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // --- Knowledge Base Logic (Normalized) ---
    function getBotResponse(input) {
        const normInput = normalizeText(input);

        // Methodology & Approach
        if (normInput.includes('metodologia') || normInput.includes('metodo') || normInput.includes('enfoque') || normInput.includes('trabajas')) {
            return "Mi metodología es el Enfoque Integrador. Adapto la terapia a ti, usando técnicas científicas (Cognitivo-Conductual, Humanista) con un trato cercano y humano.";
        }

        // Therapy Types
        if (normInput.includes('ansiedad') || normInput.includes('estres') || normInput.includes('nervios')) {
            return "Soy especialista en Ansiedad y Estrés. Te enseñaré herramientas prácticas para gestionar los síntomas y recuperar tu tranquilidad.";
        }

        if (normInput.includes('depresion') || normInput.includes('triste') || normInput.includes('animo')) {
            return "El tratamiento de la Depresión es uno de mis pilares. Trabajaremos para reactivar tu vida y superar esa sensación de estancamiento paso a paso.";
        }

        if (normInput.includes('autoestima') || normInput.includes('crecimiento') || normInput.includes('personal')) {
            return "Trabajar tu Autoestima es la mejor inversión. Te ayudaré a conocerte mejor y a relacionarte contigo mismo de forma más amable.";
        }

        if (normInput.includes('pareja') || normInput.includes('relacion')) {
            return "Principalmente hago terapia individual, pero muchos problemas de pareja mejoran cuando uno mismo está bien. Si necesitas terapia de pareja estricta, puedo recomendarte colegas.";
        }

        // Logistics
        if (normInput.includes('cita') || normInput.includes('reserva') || normInput.includes('hora') || normInput.includes('contacto')) {
            return "📅 Para pedir cita: Lo más rápido es escribirme por WhatsApp al 677 074 412. También puedes usar el formulario de esta web.";
        }

        if (normInput.includes('precio') || normInput.includes('coste') || normInput.includes('tarifa') || normInput.includes('bono')) {
            return "💰 Tarifas: Varían según si es sesión suelta o bono. Escríbeme sin compromiso por WhatsApp y te envío el dossier informativo.";
        }

        if (normInput.includes('online') || normInput.includes('videollamada') || normInput.includes('zoom')) {
            return "💻 Terapia Online: ¡Sí! Hacemos sesiones por videollamada segura. Es igual de eficaz y te ahorras el desplazamiento.";
        }

        if (normInput.includes('ubicacion') || normInput.includes('donde') || normInput.includes('direccion') || normInput.includes('consulta')) {
            return "📍 Consultas:\n1. Córdoba: Av. Guerrita 27, 1-C.\n2. Montilla: Terra Salud Integral (Pl. Dolores Ibarruri s/n).";
        }

        // Saludos
        if (normInput.includes('hola') || normInput.includes('buenos') || normInput.includes('buenas')) {
            return "¡Hola! 👋 Soy el asistente de Alejandro. ¿Te gustaría saber sobre mis terapias, precios o dónde pasar consulta?";
        }

        if (normInput.includes('gracias')) {
            return "¡A ti! Estoy por aquí si me necesitas. 😊";
        }

        return "🤔 Mmm... no estoy seguro de haberte entendido. Prueba con: 'Precios', 'Ansiedad', 'Pedir Cita' o 'Ubicación'.";
    }
});
