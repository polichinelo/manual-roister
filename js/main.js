
// DOM Elements
const navLinks = document.querySelectorAll('.nav-links li[data-target]');
const contentArea = document.getElementById('content-area');
const pageTitle = document.getElementById('page-title');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Load Dashboard by default
    loadContent('dashboard');

    // Create Modal Element
    const modalHTML = `
        <div id="details-modal" class="modal-overlay">
            <div class="glass-card modal-content">
                <button class="modal-close" onclick="closeModal()"><i class="ph-bold ph-x"></i></button>
                <h2 id="modal-title" style="margin-bottom: 1rem; font-size: 1.5rem;">Título</h2>
                <div id="modal-body">
                    <!-- Dynamic Content -->
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Close modal on click outside
    document.getElementById('details-modal').addEventListener('click', (e) => {
        if (e.target.id === 'details-modal') closeModal();
    });

    // Add Event Listeners
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Remove active class from all
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active to current
            link.classList.add('active');

            // Load Content
            const target = link.getAttribute('data-target');
            loadContent(target);
        });
    });
});

function loadContent(target) {
    // Fade out effect could go here
    contentArea.innerHTML = ''; // Clear current

    const data = SITE_DATA[target];

    if (!data) {
        contentArea.innerHTML = `<h1>Conteúdo em desenvolvimento...</h1>`;
        return;
    }

    pageTitle.textContent = data.title;

    // Render sections based on type
    if (target === 'dashboard') {
        renderDashboard(data);
    } else {
        renderEquipmentPage(data);
    }
}

function renderDashboard(data) {
    const container = document.createElement('div');
    container.className = 'fade-in';

    let html = `
        <div class="welcome-banner glass-card" style="margin-bottom: 2rem; background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1));">
            <h2>${data.welcome}</h2>
            <p>${data.intro}</p>
        </div>
        
        <h3 style="margin-bottom: 1rem;">Visão Geral do Sistema</h3>
        <div class="card-grid">
    `;

    data.kpis.forEach(kpi => {
        html += `
            <div class="glass-card">
                <div class="feature-icon"><i class="${kpi.icon}"></i></div>
                <h3>${kpi.label}</h3>
                <p>${kpi.value}</p>
            </div>
        `;
    });

    html += `</div>`;
    container.innerHTML = html;
    contentArea.appendChild(container);
}

function renderEquipmentPage(data) {
    const container = document.createElement('div');
    container.className = 'fade-in';

    let html = `
        <div class="card-grid" style="margin-bottom: 2rem;">
            <div class="glass-card" style="grid-column: span 2;">
                <h3><i class="ph-fill ph-info"></i> Resumo</h3>
                <p>${data.description}</p>
            </div>
            <div class="glass-card">
                <h3><i class="ph-fill ph-warning-octagon"></i> Sinais de Falha</h3>
                <ul style="list-style: none; margin-top: 0.5rem;">
                    ${data.failures.map(f => `<li style="margin-bottom: 0.5rem; color: var(--text-muted);"><i class="ph-fill ph-caret-right" style="color: var(--danger);"></i> ${f}</li>`).join('')}
                </ul>
            </div>
        </div>

        <h3 style="margin-bottom: 1rem;">Protocolos de Manutenção</h3>
        <div class="card-grid">
    `;

    data.maintenance.forEach(item => {
        html += `
            <div class="glass-card maintenance-card" style="cursor: pointer;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <span style="background: rgba(255,255,255,0.1); padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; border: 1px solid rgba(255,255,255,0.1);">${item.frequency}</span>
                    <i class="ph-fill ${getIconForType(item.type)}" style="color: var(--text-muted); transition: color 0.3s;"></i>
                </div>
                <h3>${item.title} <i class="ph-bold ph-arrow-right" style="font-size: 0.8em; opacity: 0.5; margin-left: auto;"></i></h3>
                <p>${item.procedures}</p>
                <div style="margin-top: 1rem; font-size: 0.85rem; color: var(--primary); opacity: 0; transform: translateY(5px); transition: all 0.3s;">
                    Ver Detalhes Completos
                </div>
            </div>
        `;
    });

    html += `</div>`;

    // MEDIA SECTION
    if (data.media && data.media.length > 0) {
        html += `<h3 style="margin: 2rem 0 1rem;">Biblioteca Multimídia</h3>
                 <div class="card-grid">`;

        data.media.forEach(item => {
            html += `<div class="glass-card">`;

            if (item.type === 'video') {
                html += `
                    <div style="margin-bottom: 1rem; border-radius: 8px; overflow: hidden; background: #000;">
                        <video controls style="width: 100%; height: auto;">
                            <source src="${encodeURI(item.path)}" type="video/mp4">
                            Seu navegador não suporta este vídeo.
                        </video>
                    </div>
                `;
            } else if (item.type === 'audio') {
                html += `
                    <div style="margin-bottom: 1rem;">
                        <audio controls style="width: 100%;">
                            <source src="${encodeURI(item.path)}" type="audio/mp4">
                        </audio>
                    </div>
                `;
            }

            html += `
                <h3><i class="ph-fill ${getIconForMedia(item.type)}"></i> ${item.title}</h3>
                <a href="${encodeURI(item.path)}" target="_blank" style="display: inline-block; margin-top: 1rem; color: var(--primary); text-decoration: none; font-size: 0.9rem;">
                    <i class="ph-bold ph-download-simple"></i> Abrir Arquivo
                </a>
            </div>`;
        });

        html += `</div>`;
    }

    container.innerHTML = html;
    contentArea.appendChild(container);

    // Attach click listeners for details
    const maintenanceCards = container.querySelectorAll('.maintenance-card');
    maintenanceCards.forEach((card, index) => {
        card.addEventListener('click', () => openModal(data.maintenance[index]));
    });
}

function openModal(item) {
    const modal = document.getElementById('details-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    if (!modal) return;

    modalTitle.textContent = item.title;

    // Fallback if no details
    const details = item.details || `
        <p><strong>Procedimento:</strong> ${item.procedures}</p>
        <p style="margin-top: 1rem; color: var(--text-muted); font-style: italic;">
            Detalhes técnicos adicionais disponíveis nos manuais PDF anexos.
        </p>
    `;

    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem; display: flex; gap: 1rem;">
            <span style="background: rgba(99, 102, 241, 0.2); color: #818cf8; padding: 4px 12px; border-radius: 12px; font-size: 0.85rem;">${item.frequency}</span>
            <span style="background: rgba(255, 255, 255, 0.1); padding: 4px 12px; border-radius: 12px; font-size: 0.85rem;">${item.type}</span>
        </div>
        <div style="line-height: 1.6; color: var(--text-muted);">
            ${details}
        </div>
    `;

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('details-modal');
    if (modal) modal.classList.remove('active');
}

function getIconForMedia(type) {
    if (type === 'video') return 'ph-film-strip';
    if (type === 'audio') return 'ph-speaker-high';
    if (type === 'pdf') return 'ph-file-pdf';
    return 'ph-file';
}

function getIconForType(type) {
    if (type === 'Limpeza') return 'ph-sparkle';
    if (type === 'Mecânica') return 'ph-wrench';
    if (type === 'Inspeção') return 'ph-eye';
    return 'ph-check-circle';
}
