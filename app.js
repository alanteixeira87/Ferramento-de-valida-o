// -------------------------------------------------------------
// ÍCONES (Lucide, https://lucide.dev): SVG embutido que herda currentColor
// -------------------------------------------------------------
const LUCIDE_ICONS = {
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'minus': '<path d="M5 12h14"/>',
    'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'circle-x': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'camera': '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    'lock-open': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'loader-circle': '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'rotate-cw': '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
    'grip-vertical': '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
};
function lucideIcon(name, size = 18, extraClass = '') {
    return `<svg class="icon ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LUCIDE_ICONS[name]}</svg>`;
}

// -------------------------------------------------------------
// TEMA CLARO / ESCURO
// Sem escolha salva, segue o sistema operacional; o botão grava a escolha em data-theme.
// -------------------------------------------------------------
const THEME_KEY = 'qa-theme';
const systemDarkTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeToggles = document.querySelectorAll('[data-theme-toggle]');

function currentTheme() {
    return document.documentElement.dataset.theme || (systemDarkTheme.matches ? 'dark' : 'light');
}

function renderThemeToggles() {
    const isDark = currentTheme() === 'dark';
    themeToggles.forEach(button => {
        button.innerHTML = `${lucideIcon(isDark ? 'sun' : 'moon', 18)}<span>${isDark ? 'Tema claro' : 'Tema escuro'}</span>`;
        button.setAttribute('aria-label', isDark ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
    });
}

themeToggles.forEach(button => button.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    renderThemeToggles();
}));
systemDarkTheme.addEventListener('change', renderThemeToggles);
renderThemeToggles();

// -------------------------------------------------------------
// LÓGICA DE LOGIN E NAVEGAÇÃO SPA (DASHBOARD)
// -------------------------------------------------------------
const loginForm = document.getElementById('loginForm');
const passwordInput = document.getElementById('passwordInput');
const loginError = document.getElementById('loginError');
const loginScreen = document.getElementById('loginScreen');
const mainApp = document.getElementById('mainApp');
const logoutBtn = document.getElementById('logoutBtn');

const btnNavTests = document.getElementById('btnNavTests');
const btnNavStateDashboard = document.getElementById('btnNavStateDashboard');
const btnNavDocs = document.getElementById('btnNavDocs');
const btnNavDailyReport = document.getElementById('btnNavDailyReport');
const viewTests = document.getElementById('viewTests');
const viewStateDashboard = document.getElementById('viewStateDashboard');
const viewDocs = document.getElementById('viewDocs');
const viewDailyReport = document.getElementById('viewDailyReport');

// A sessão vale para a aba atual: sobrevive ao F5 e termina ao fechar a aba ou sair do sistema.
const SESSION_KEY = 'qa-session';
const ACTIVE_VIEW_KEY = 'qa-active-view';

function setSessionActive(active) {
    try {
        if (active) sessionStorage.setItem(SESSION_KEY, '1');
        else { sessionStorage.removeItem(SESSION_KEY); sessionStorage.removeItem(ACTIVE_VIEW_KEY); }
    } catch (e) {}
    if (active) document.documentElement.dataset.session = 'active';
    else delete document.documentElement.dataset.session;
}

if(loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (passwordInput.value === "admin123") {
            setSessionActive(true);
            loginScreen.style.display = 'none';
            mainApp.style.display = 'flex';
            passwordInput.value = '';
            loginError.style.display = 'none';
        } else {
            loginError.style.display = 'block';
            passwordInput.focus();
        }
    });
}

if(logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        setSessionActive(false);
        setActiveView('tests');
        mainApp.style.display = 'none';
        loginScreen.style.display = 'flex';
    });
}

function setActiveView(activeView) {
    if (activeView === 'state-dashboard') activeView = 'tests';
    if (document.documentElement.dataset.session === 'active') {
        try { sessionStorage.setItem(ACTIVE_VIEW_KEY, activeView); } catch (e) {}
    }

    [btnNavTests, btnNavStateDashboard, btnNavDocs, btnNavDailyReport].forEach(btn => btn?.classList.remove('active'));
    [viewTests, viewStateDashboard, viewDocs, viewDailyReport].forEach(view => view?.classList.remove('active'));

    if (activeView === 'tests') {
        btnNavTests?.classList.add('active');
        viewTests?.classList.add('active');
    } else if (activeView === 'state-dashboard') {
        btnNavStateDashboard?.classList.add('active');
        viewStateDashboard?.classList.add('active');
    } else if (activeView === 'daily-report') {
        btnNavDailyReport?.classList.add('active'); viewDailyReport?.classList.add('active');
        window.dispatchEvent(new CustomEvent('daily-report-opened'));
    } else if (activeView === 'docs') {
        btnNavDocs?.classList.add('active');
        viewDocs?.classList.add('active');
    }
}

if(btnNavTests && btnNavDocs && viewTests && viewDocs) {
    btnNavTests.addEventListener('click', () => setActiveView('tests'));
    btnNavStateDashboard?.addEventListener('click', () => setActiveView('state-dashboard'));
    btnNavDocs.addEventListener('click', () => setActiveView('docs'));
    btnNavDailyReport?.addEventListener('click', () => setActiveView('daily-report'));
}

// Após F5 com sessão ativa: volta direto ao dashboard, na mesma tela em que o analista estava.
if (document.documentElement.dataset.session === 'active') {
    loginScreen.style.display = 'none';
    mainApp.style.display = 'flex';
    let savedView = null;
    try { savedView = sessionStorage.getItem(ACTIVE_VIEW_KEY); } catch (e) {}
    if (['tests', 'daily-report', 'docs'].includes(savedView)) setActiveView(savedView);
}

// -------------------------------------------------------------
// BANCO DE DADOS EMBUTIDO (AS-ID -> MARCA TRANSMISSORA)
// -------------------------------------------------------------
const dbAsId = {
    "22edf759-2e70-4ed3-a720-6baf7e5dafd4": { "nome": "99Pay", "conglomerado": "18a5f8fd-836e-4a7f-8db3-32d0c98da989" },
    "c42307b0-461f-4242-a72c-0694a05ca199": { "nome": "ACCREDITO-SCD", "conglomerado": "12db6790-1ec9-4199-b20a-2820b7ec22c2" },
    "6ca7c7a8-cfc5-43ba-b478-64e0014e5e98": { "nome": "ADIQ AS", "conglomerado": "94a7df48-32d7-5c26-82e1-ad9ae54590a6" },
    "0ff2d23d-792c-4398-a404-005313b556c1": { "nome": "Agibank", "conglomerado": "b6e68e03-c85d-54e8-8649-6e9bf9bb5dd8" },
    "283ed41d-7844-4151-8036-1b5ce76eb6fc": { "nome": "Ágora Investimentos", "conglomerado": "0481f9fe-c01b-51c8-88d2-9a18d32b19b3" },
    "71dee9d4-f089-4935-b860-caf2ee46a3be": { "nome": "AILOS", "conglomerado": "f7817b3c-c319-575f-8896-727c1b12cfda" },
    "0b86e761-c797-4247-82be-8c6037d723c5": { "nome": "Alfa", "conglomerado": "e0d17755-eb2b-539d-b90c-a765cdeefc2b" },
    "3659d95a-9916-4b5f-a47a-df37f4dfe7d3": { "nome": "AME DIGITAL", "conglomerado": "17bcf6a1-4249-45cf-a2f1-db0fbcdbecad" },
    "ead802ba-72ce-4e31-866f-463e03e4b4b1": { "nome": "Antrak Bank", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "268a7fa9-c764-493f-be0d-d6a0abf703bd": { "nome": "Asaas", "conglomerado": "7e780f5a-c95e-4e5e-a4e7-66a4fa43dc6c" },
    "acc11cea-cd64-47e8-9af0-f9d40368cf2a": { "nome": "Azimut Brasil", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "0bd96437-1521-4443-b5a4-92441cdf38cb": { "nome": "Banco ABC Brasil", "conglomerado": "6029b5af-4c13-52ee-b33d-2bc9fd938bdd" },
    "eca0b435-cb2d-45d9-b35a-7e22968b3a68": { "nome": "Banco Arbi S/A", "conglomerado": "65a9cfe4-b7a1-5b59-8e10-3ce0e271b0a5" },
    "cf6aca04-eba7-40f3-beec-fb35cd0ff223": { "nome": "Banco Bari", "conglomerado": "d8ffa2e6-eb03-51fc-b594-6c45275c8391" },
    "cc26199f-4949-4efd-9e1e-f21a34fd0239": { "nome": "Banco Bmg S.A", "conglomerado": "4ae2cefb-e3c1-5624-9448-b3aa4777c539" },
    "baaaf803-04a5-4d0f-8de1-ec4c1adfd27e": { "nome": "BANCO BS2", "conglomerado": "8360e812-a665-5575-b32d-184cebe50e9d" },
    "965a0520-a103-495b-86c1-7e6b4cc4e1f2": { "nome": "Banco BV", "conglomerado": "062c5edb-4e83-5002-9981-e2a96c5ad41e" },
    "e5355a94-5218-4314-82f9-1a5cabdde134": { "nome": "Banco BV Private", "conglomerado": "062c5edb-4e83-5002-9981-e2a96c5ad41e" },
    "4831632d-07f1-472a-a402-ecc4f37b5727": { "nome": "Banco BV Corporate", "conglomerado": "062c5edb-4e83-5002-9981-e2a96c5ad41e" },
    "d16973c6-254d-4c81-a7aa-7a5dbb95073b": { "nome": "Banco BV Web", "conglomerado": "062c5edb-4e83-5002-9981-e2a96c5ad41e" },
    "498f0d4f-3ff7-4010-a43f-f59c63680f27": { "nome": "Banco da Amazônia", "conglomerado": "9ff5e023-dcfe-595b-8be9-4a1b9c1597d6" },
    "f4889d2e-5d68-4c70-81eb-10add5281ea0": { "nome": "Banco Digimais", "conglomerado": "36404f3b-743d-5b87-92a0-ddda3618e7a1" },
    "f9cabb03-876d-4eea-974c-0d8ce4bd4860": { "nome": "Banco Digio", "conglomerado": "27aea8f6-2119-55f8-9553-5ad4b08eeb17" },
    "75db457a-612d-4d62-b557-ba9d32b05216": { "nome": "Banco do Brasil", "conglomerado": "9415f224-9f58-56b5-af4c-085b4438e4eb" },
    "6370a748-6bda-4a37-9e88-5e68cc4cf100": { "nome": "Banco do Nordeste do Brasil S.A.", "conglomerado": "a60b7fb5-f7f3-5536-a41f-1bff137f47d1" },
    "4e984f7b-e7a2-4f61-ba42-f8f85fc15afb": { "nome": "Banco Fibra", "conglomerado": "f8993e33-8f0c-5530-9207-2d9cf8454ee3" },
    "c308d06e-65d1-4aab-997d-4e9f0e8f3129": { "nome": "Banco Genial", "conglomerado": "8292c33e-d95a-5fe7-8f27-dd7a95c68b55" },
    "10efab32-f7f1-41de-84b3-6c7607041474": { "nome": "Banco Guanabara", "conglomerado": "611fbe39-0dc5-521f-8065-0fe780dd90e0" },
    "c8ee6463-eadf-4868-ab6f-af45508f2262": { "nome": "BANCO INDUSTRIAL DO BRASIL", "conglomerado": "d6d2f28d-b019-506c-a438-b11fb1172812" },
    "fcef8e3a-1a48-4a43-9946-0737b029c0c5": { "nome": "Banco Inter - Dados", "conglomerado": "31ee4f72-8769-5136-83e4-03f2dd4c935e" },
    "d7e27a98-ef6c-4b79-b2d8-c2527eba8d84": { "nome": "Banco Inter - Pagamento", "conglomerado": "31ee4f72-8769-5136-83e4-03f2dd4c935e" },
    "efcd384a-81ed-4ac4-baab-e2236132ed59": { "nome": "Banco Inter PJ", "conglomerado": "31ee4f72-8769-5136-83e4-03f2dd4c935e" },
    "6534a862-047e-46c8-9c63-649a5c1bb836": { "nome": "BANCO KEB HANA DO BRASIL S.A.", "conglomerado": "f37149e6-e033-5f11-af23-c5c161794a93" },
    "fddcd293-b518-4b19-a5ca-6a52bc0f151d": { "nome": "Banco Master S.A.", "conglomerado": "1e6aeb44-8b00-5e2a-bcf7-e3db7f3b7e6f" },
    "d58911b5-9c4c-4570-ba32-d0bd0dbc2816": { "nome": "Banco Mercantil", "conglomerado": "5d249486-c697-5295-a856-9955ed3ac332" },
    "3dd83d5d-52cd-43a4-ae23-02f5c5caec38": { "nome": "Banco Original", "conglomerado": "d3f8a4f7-7b6e-5b82-bdbe-bd90414650f0" },
    "612da9a3-ee82-4f9e-9919-fa8ba88800f9": { "nome": "Banco PAN", "conglomerado": "b6a214c7-6332-5a41-8464-a281fb9a4ca0" },
    "3ee8118f-7a93-4e98-871e-653be017ab31": { "nome": "Banco Paulista", "conglomerado": "99aff3b0-5617-5fad-bc6e-66e320a217fc" },
    "a0fe7f9c-91b4-4eab-a0fe-77eb55037d33": { "nome": "Banco RCI - Brasil", "conglomerado": "67a8b715-9318-5a6d-b3cd-3d2e8f2b6cb8" },
    "4719b9dc-8bf0-4ea3-a70d-c85ef8b11682": { "nome": "Banco Ribeirão Preto", "conglomerado": "52d0905b-0a8d-5fcb-a0d1-92ab96ab789e" },
    "aaacb9cf-e8c3-402b-93b8-cf4d3e2ec497": { "nome": "Banco Santander", "conglomerado": "b8d20b1b-e8a7-5099-8174-05ea48bcb566" },
    "e510f7b9-6c52-49e4-8245-8a0eda504001": { "nome": "BANCO SEMEAR", "conglomerado": "abad7f92-1528-5bbf-93fe-1e630e4cb913" },
    "2cac58c2-f9e5-48a3-b981-7263a0641645": { "nome": "Banco Sofisa S.A.", "conglomerado": "bb3b0993-554d-5ea4-91ee-13af4ffe988d" },
    "a0acc9e7-9d32-4f7a-8ddf-a51ea9590285": { "nome": "BANCO TOPAZIO", "conglomerado": "c7b11d9f-05a9-5cca-bfc7-2f103fdfbf99" },
    "9c77c82e-b2e9-46f8-82ee-cc56eb5fb7bc": { "nome": "Banco Voiter SA", "conglomerado": "b23de9c7-5c58-5ca2-867c-74cc65a2b435" },
    "8dd11bd5-165e-4662-9eaa-112ef0d499c0": { "nome": "Banco XP S.A.", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "8d92e794-7e32-43d2-a80e-8e19c3931bf4": { "nome": "Banco XP S.A. (Rico)", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "d0056aca-6180-4ae4-95fa-2e30a08b4a9a": { "nome": "Banco XP S.A. (XP Empresas)", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "d9dbbb94-3595-4e37-8166-055d55110715": { "nome": "BANESE", "conglomerado": "2d8829d2-4784-5a8a-9243-abd4a579000e" },
    "18ce9615-81de-4aaa-8671-e8a95d570fb8": { "nome": "Banestes AS", "conglomerado": "56d70da7-b73c-5b59-801a-54fb418e95ed" },
    "f2d8fb8a-9fa7-4810-8acb-f9e1cfe5319d": { "nome": "Bank Universal", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "42b54bec-08c3-4d0c-8292-f9391d2a95ea": { "nome": "Bankly", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "15712c2b-e8eb-4e2f-b84d-656c20d7ef0c": { "nome": "Banpará", "conglomerado": "0663f6ea-2dd2-5b19-9194-dda6763dca7f" },
    "a9395de2-1a63-46d8-b68e-90843cac23ae": { "nome": "banQi", "conglomerado": "1dd7da04-b620-462c-9587-86391979bf57" },
    "88dc57a4-1dab-4493-8b02-b8f0c15a2d89": { "nome": "Banrisul", "conglomerado": "2a01e202-e8f0-5f5a-9651-ebc257371e6e" },
    "c22b2b54-ba1e-41fe-a795-d04f218dcafe": { "nome": "Beeteller Bank", "conglomerado": "84cb10cd-0dd6-4906-8f7e-06c4356f266c" },
    "534cb72a-c838-4a05-ba1b-92b9d961f9a4": { "nome": "Belvo", "conglomerado": "5883e379-43b1-4184-8304-df32a018620e" },
    "401eed26-3e2c-49c4-b5a7-7cbb5d6bfc38": { "nome": "BNDES", "conglomerado": "7d1cf083-fae2-559b-b6ed-d01a7230062f" },
    "702595cb-d881-40b7-8ba7-17db7843f499": { "nome": "BOCOM BBM", "conglomerado": "4a7250ec-eac5-5d8f-b7eb-dc0e8e880203" },
    "828df264-8889-4943-8315-8cbf923224a8": { "nome": "BONUSPAGO SCD S.A.", "conglomerado": "855a97b0-4e20-4379-8fc1-a2954b344637" },
    "579d1186-f64c-4ebb-8530-2c6db9f2a10f": { "nome": "BPP", "conglomerado": "b20c07c6-ec63-5add-bdef-e1023017f166" },
    "95793a20-8c97-4ee3-8685-a62b175bf4e9": { "nome": "Bradescard", "conglomerado": "b2cf16dd-b545-5676-a8eb-76980bd72315" },
    "242885d5-30a1-4e0c-aac4-627d4a1af77b": { "nome": "Bradesco Cartões", "conglomerado": "a72a6d4f-79be-5362-afb6-f8d9c9c39cf5" },
    "b1517256-b39f-4b5a-9418-8d961bbfc2a7": { "nome": "Bradesco Empresas e Negócios", "conglomerado": "a72a6d4f-79be-5362-afb6-f8d9c9c39cf5" },
    "1085e482-4aad-4761-9515-35f364f8f5f3": { "nome": "Bradesco Financiamentos", "conglomerado": "21d26a33-f1bc-5a9e-956c-0bfe048608da" },
    "c6b15844-e748-4408-abb6-e71fd59d71c5": { "nome": "Bradesco Net Empresas", "conglomerado": "a72a6d4f-79be-5362-afb6-f8d9c9c39cf5" },
    "439a9b5c-2cfb-4e57-b60b-20eea83899ca": { "nome": "Bradesco", "conglomerado": "a72a6d4f-79be-5362-afb6-f8d9c9c39cf5" },
    "53b9dd3a-1dc4-4891-9b97-f0a5422532b3": { "nome": "BRASILCARD", "conglomerado": "713a6187-0765-43a8-8c08-df41c5cae389" },
    "6ec597a9-facd-4513-b168-7b8358314c06": { "nome": "BRB - Banco de Brasilia - Dados", "conglomerado": "effb6cae-e6d6-5f0b-8f31-ee7922850300" },
    "40463326-a162-4b44-9afe-7803a6554e31": { "nome": "BRB - Banco de Brasilia - Pagamento", "conglomerado": "effb6cae-e6d6-5f0b-8f31-ee7922850300" },
    "b397dd9c-62b2-4632-bce7-85f56666c083": { "nome": "BTG Banking", "conglomerado": "0bd0b05e-ce18-5105-bbe9-ddf16a79eff9" },
    "ecfee7e8-733e-4bf4-af2a-e72f97d6591e": { "nome": "BTG Corporate", "conglomerado": "0bd0b05e-ce18-5105-bbe9-ddf16a79eff9" },
    "2d641a88-4441-44d9-b39a-a864d1ce8890": { "nome": "BTG Empresas", "conglomerado": "0bd0b05e-ce18-5105-bbe9-ddf16a79eff9" },
    "2caec6e4-9ee2-402d-ad73-465198bd9250": { "nome": "BTG Investimentos", "conglomerado": "0bd0b05e-ce18-5105-bbe9-ddf16a79eff9" },
    "699d679e-3932-493e-88b9-9c5d46eb98cf": { "nome": "BTG Wealth Management", "conglomerado": "0bd0b05e-ce18-5105-bbe9-ddf16a79eff9" },
    "6a0ec228-70b7-4292-9e64-8fa731b2a730": { "nome": "C6 Bank", "conglomerado": "b024cf43-9ce6-52c4-8820-9b5d0bccb74c" },
    "221601a9-6e70-4698-9ea3-1bb28ceb4269": { "nome": "CAIXA", "conglomerado": "c160a6f5-e5df-5067-9e97-ec6fba62fd87" },
    "e69c25b5-c63a-4c25-8564-81f57436481c": { "nome": "CAIXA Tem", "conglomerado": "c160a6f5-e5df-5067-9e97-ec6fba62fd87" },
    "5681c2ff-fcca-475e-a925-95d5cb4f16e0": { "nome": "Cartão Luiza", "conglomerado": "9001a505-f134-534b-aa67-57a462507c61" },
    "6cc863fe-fc77-434a-a585-378ba0788e3f": { "nome": "Cartos SCD", "conglomerado": "ea5f58d1-b363-58ef-9d09-46ae53398b5d" },
    "8823ead9-54e3-421b-973d-1606e21b9945": { "nome": "Caruana SCFI", "conglomerado": "97b71d05-05bc-5f97-9097-1ae718b8b683" },
    "cbca1a1f-84b3-4914-b24d-4f46b8bf57cd": { "nome": "casadocredito", "conglomerado": "796fa4b9-5321-4515-b35b-5de27ae9f7dc" },
    "4461caea-0ec0-4f90-a3f6-016d17b62f55": { "nome": "CIELO", "conglomerado": "d96d6def-7f8f-5623-b15a-0bb5910920d1" },
    "a23ae936-13c2-4220-b20b-bcd8753b2619": { "nome": "CITI", "conglomerado": "df49c2b5-0de6-5a66-a05a-233f1d3cce65" },
    "1daa59f5-920c-4a51-a6ec-3dffdc9682a9": { "nome": "Citibank Distribuidora De TVM", "conglomerado": "df49c2b5-0de6-5a66-a05a-233f1d3cce65" },
    "f78a4da9-7060-43da-a774-9613103415f7": { "nome": "Citibank N.A.", "conglomerado": "df49c2b5-0de6-5a66-a05a-233f1d3cce65" },
    "d3d5e2a1-5448-4d04-ad40-a63003f07e62": { "nome": "Citigroup Global Markets Brasil CCTVM", "conglomerado": "df49c2b5-0de6-5a66-a05a-233f1d3cce65" },
    "0334b3ad-d466-4a5d-bb88-fa12caff07bb": { "nome": "Clear Corretora", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "87f64a5a-474c-4189-80a0-d3cd55718223": { "nome": "Clear Corretora - Nativo", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "6e3b6f08-23c5-4284-ae5e-e6428e317a86": { "nome": "Cora Auth Server", "conglomerado": "19f45346-a153-584d-b10f-3f57a20c4a75" },
    "17a729fb-97f2-450f-90f6-b4d918e47e4a": { "nome": "CRB Bank", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "66d1ea35-f2eb-4e76-a6b3-477369064045": { "nome": "Credi Nissan", "conglomerado": "67a8b715-9318-5a6d-b3cd-3d2e8f2b6cb8" },
    "f7720aec-5448-4e11-bb5f-72a5f24d06a5": { "nome": "CrediAliança", "conglomerado": "3f0dcd58-52ba-5907-b1e5-e523d37fa458" },
    "165dda80-d894-4a0a-82c6-1b06d7485bf5": { "nome": "Credicard", "conglomerado": "b6b68aba-7b89-5981-8679-28a4244df514" },
    "4e1775d2-d552-47a0-8cd4-38e95a536a4d": { "nome": "Credicoamo", "conglomerado": "2b72d01e-4469-5cdf-a408-c91732b2f772" },
    "732e5d11-11dd-4d63-8483-58bf66ac053b": { "nome": "Credicoopavel", "conglomerado": "5702d43c-be28-5b7b-921e-ab8ab9ea3048" },
    "16047ce9-f130-4450-a73a-44c2b2e1d99b": { "nome": "CREDISAN", "conglomerado": "669dde76-c7a6-535b-8e9b-a8d8ef6b34d6" },
    "fe1bd3c6-8252-4d03-8d65-03ebd34c678f": { "nome": "CrediSIS", "conglomerado": "c0a5427f-2e13-5723-a80e-308e7c31e112" },
    "12532faa-fb28-4534-81a6-8aad89b59887": { "nome": "Credsystem", "conglomerado": "f1d2b054-dc92-4beb-9a9e-0a3607e8d3b7" },
    "d0a262b8-e097-4e53-b5c1-7c26d064afbd": { "nome": "Crefisa", "conglomerado": "9294c0e8-ab01-5614-942d-97f261fe3454" },
    "577885e8-a376-46e7-bbc5-3b41ae992490": { "nome": "CREHNOR LARANJEIRAS", "conglomerado": "37ec98b8-55de-5abe-8928-9d3540d1bbae" },
    "58cd46f4-278d-4ba1-9d8f-82135530d86d": { "nome": "creserv", "conglomerado": "e3dcda74-fe45-5c56-8df6-467657300a33" },
    "408f1bc6-4c6e-4938-8082-003a085f86f6": { "nome": "Cresol", "conglomerado": "7f1d4439-d1d5-5cf8-84a9-fd05305db9c2" },
    "051a52a4-711d-49a9-8452-0f4b35871482": { "nome": "Daycoval", "conglomerado": "af6ca85f-e197-5bfa-9202-35a1be4dee60" },
    "a949b528-44a4-4793-afa9-89bd659c5a23": { "nome": "dLocal", "conglomerado": "2af3b0a1-b810-4e6d-95f0-95f1a9fd8097" },
    "d8268cae-e69d-4b8b-866c-66281ddb3819": { "nome": "EBANX", "conglomerado": "61d294e0-7dce-5ef3-97db-aebe989df40c" },
    "ebbed125-5cd7-42e3-965d-2e7af8e3b7ae": { "nome": "Efí S.A.", "conglomerado": "b43131be-6a7f-5bfb-b436-c3ac5c5c2dac" },
    "895826af-c01b-4805-8a90-e0aea0f6f909": { "nome": "Ella Bank", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "77f28126-03fa-48fa-9ae6-0f3d2995b99c": { "nome": "EMCASH", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "0e3b4087-7b5e-4d27-ad8f-06acab7b0b73": { "nome": "Empréstimo Sim", "conglomerado": "f83bee4f-26df-53d7-8335-a8a6edd7e340" },
    "c002faf0-e6ba-439a-8079-3299c0026e05": { "nome": "EQI", "conglomerado": "0bd0b05e-ce18-5105-bbe9-ddf16a79eff9" },
    "4dec626e-a458-49ef-9191-38560c4b354f": { "nome": "Ewally", "conglomerado": "7bf9806a-b7f5-4515-9ac7-5c155e3cf068" },
    "72f143e8-4f65-423e-ad72-0428791194b6": { "nome": "Fast", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "50e27c13-8e0d-498a-8f3a-e463b34d59fb": { "nome": "Fidúcia", "conglomerado": "cee01906-9630-41af-b186-155ef49ba13b" },
    "ca530b71-0e3c-41d0-ae45-7f8836a08a97": { "nome": "Finnet", "conglomerado": "39bf5c68-08b7-4039-9fb3-b211792c5082" },
    "cb9c5532-c649-4268-8a8d-0787a277318e": { "nome": "FitBank", "conglomerado": "46efd0ae-a7d7-4858-a272-fa3790e16795" },
    "f569b097-e5a5-4996-b20d-7ff524287da2": { "nome": "GERU SCD", "conglomerado": "0ca05092-025f-47c4-b878-4a03c150cccf" },
    "ba49bb87-33cb-4f97-b819-b7b8fac06166": { "nome": "Getnet", "conglomerado": "37069280-dd12-5475-b79e-2e434bb8db4b" },
    "9c6d71aa-1106-4e25-a2ac-9203898117b8": { "nome": "Health Cash", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "2239bcff-58db-4b43-a47d-0d91201bcf62": { "nome": "Hipercard", "conglomerado": "8f25b949-de2d-59c2-967a-2f4ca924890e" },
    "759feeba-2c5e-41b9-81dc-f68d65f69087": { "nome": "Hyundai Financiamentos", "conglomerado": "e5f4ae4a-9732-5a9d-86f6-31509e7dd46a" },
    "f7289672-301a-4053-8716-bdcc671767ad": { "nome": "IBIAM", "conglomerado": "25f7932a-a188-5491-896c-5bda5f4fd789" },
    "ffba6a4b-b8c0-43fe-a802-4cc65f47c7fa": { "nome": "Indigo Investimentos", "conglomerado": "d718ef55-3d7d-4b2f-90be-5db12e91fbcd" },
    "8cdad2fd-c8d5-42c0-9a00-f0f6826470d2": { "nome": "InfinitePay", "conglomerado": "fae29bd3-fac3-4f34-b2e1-139ba63f9440" },
    "a9a63c7c-8a64-41f6-b419-0cfe3579343b": { "nome": "Iniciador", "conglomerado": "0e5ae3f4-ad98-4b40-b603-d9fed2a5f89b" },
    "d2194006-7f15-4356-a689-9b66009fee1a": { "nome": "Investimentos BB", "conglomerado": "9415f224-9f58-56b5-af4c-085b4438e4eb" },
    "80a8f94c-6c7b-4731-9611-952f3bdfd00c": { "nome": "Íon", "conglomerado": "9c721898-9ce0-50f1-bf85-05075557850b" },
    "68308291-ec0d-4398-83ce-68b6b1087e49": { "nome": "Itaú", "conglomerado": "9c721898-9ce0-50f1-bf85-05075557850b" },
    "7c6748a1-2be0-4593-a769-77feb406b3a0": { "nome": "Itaú Empresas", "conglomerado": "9c721898-9ce0-50f1-bf85-05075557850b" },
    "be5d6358-cdbb-47c5-93ff-cb999d992a9a": { "nome": "Itaú Emps", "conglomerado": "9c721898-9ce0-50f1-bf85-05075557850b" },
    "969e8463-c8e5-4074-b467-0b7f1fbe6a28": { "nome": "Itaucard", "conglomerado": "9c721898-9ce0-50f1-bf85-05075557850b" },
    "497accee-16a6-4daa-84a1-83eb8f46fed0": { "nome": "Iti", "conglomerado": "9c721898-9ce0-50f1-bf85-05075557850b" },
    "365ce24f-3873-44ec-a6a5-f6788bb7c9a7": { "nome": "Iugu", "conglomerado": "f1f45e74-57da-43d0-b246-fbb29e348661" },
    "251a15c0-610b-48c2-a9cb-37ed9e4a09d4": { "nome": "J17 Sociedade de Crédito", "conglomerado": "ed159ebc-0757-4964-9b63-c2d52fe58674" },
    "06514173-55e6-4dcd-9177-1c129935b859": { "nome": "JP Morgan", "conglomerado": "5b4514ba-7aec-5ad2-90c7-6c9adf4ed398" },
    "8b11c686-57bf-4000-94c8-e950ae4d7410": { "nome": "Klavi", "conglomerado": "63157678-2559-4c12-a1f8-859a278e408a" },
    "b4c57bee-261d-48d5-97ba-e3599029cd05": { "nome": "LISTO", "conglomerado": "ca146165-ab58-4c91-b023-baedddbf9f16" },
    "6b3e8b90-8c15-49d4-90c4-bb3e87de2f90": { "nome": "Losango", "conglomerado": "ccdce1b1-79f4-5c42-8ba9-13cb23a18b71" },
    "ffb7aac7-b6a8-4091-a0f4-6cf17865ff46": { "nome": "MagaluPay Empresas", "conglomerado": "7eebe017-cb01-498c-81e4-6b4149b18e93" },
    "816974ca-175b-4401-9666-db7a586757bd": { "nome": "MagaluPay", "conglomerado": "7eebe017-cb01-498c-81e4-6b4149b18e93" },
    "dcd4560f-574e-43ff-93a3-a4b4e5106899": { "nome": "MEI Fácil", "conglomerado": "6f86d2ab-8ef7-4a9b-8c5f-d081f183c490" },
    "4095c8fe-55d9-4596-a62a-c3bcc04a85db": { "nome": "Méliuz", "conglomerado": "062c5edb-4e83-5002-9981-e2a96c5ad41e" },
    "9326f9b2-ae57-42c4-a0d9-acc4ba434696": { "nome": "Mercado Pago", "conglomerado": "e5a1c7ad-11d4-560d-914c-611003a39219" },
    "7a7a9a8d-f086-44b6-b81e-215d516c27c1": { "nome": "Midway", "conglomerado": "42609b73-82bc-5758-9c12-7e0bcc84885e" },
    "f90732bc-7eb7-4d8f-8e4e-913583d95b6c": { "nome": "Mobilize Financial Services", "conglomerado": "67a8b715-9318-5a6d-b3cd-3d2e8f2b6cb8" },
    "10987c3d-7f6a-4a54-a25d-9eb3e2ab30bf": { "nome": "modalmais Trader", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "6976323f-fe2a-4ac5-a5d6-db3016b70278": { "nome": "MoneyPlus Auth Server", "conglomerado": "f475af96-81d1-5a95-a656-f8a824bb84e3" },
    "778319f3-7593-45ec-a029-8eadbf8ceef7": { "nome": "Monte Bravo", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "6043c568-5ecb-4ee1-a01a-92ad3baf3d05": { "nome": "Necton", "conglomerado": "0bd0b05e-ce18-5105-bbe9-ddf16a79eff9" },
    "3f15766b-4fc1-4d22-b6ee-5eb05d6cec8f": { "nome": "Neon", "conglomerado": "6f86d2ab-8ef7-4a9b-8c5f-d081f183c490" },
    "ba185564-2e26-420e-b6bb-af5bc7102480": { "nome": "next", "conglomerado": "a72a6d4f-79be-5362-afb6-f8d9c9c39cf5" },
    "37c33803-d50b-4308-a5d9-4abc540b9813": { "nome": "Nitybank", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "06c19499-3412-4125-84b7-d0fbc98b5019": { "nome": "Nubank", "conglomerado": "926e3037-a685-553c-afa3-f7cb46ff8084" },
    "7b11125f-4e15-4a2b-bc8e-2bac790e586b": { "nome": "Numbrs", "conglomerado": "1a7178ab-ed8d-5475-89b7-5f1f9c6a3e25" },
    "7c85a529-958f-4065-bf0d-edf00800b675": { "nome": "Olé Consignado", "conglomerado": "b8d20b1b-e8a7-5099-8174-05ea48bcb566" },
    "baf2de93-5d38-4da9-887a-70b485bc21fb": { "nome": "OMNI BANCO SA", "conglomerado": "0dd36270-d5d6-5bec-86ca-c9b8fcb015dd" },
    "40a9d1b3-4888-4010-af48-937ceac75a01": { "nome": "Ótimo SCD", "conglomerado": "c79aa350-5325-5e8c-bf9d-437a58748090" },
    "3557f9f7-897a-45a2-9b3b-86a9eb8061dd": { "nome": "Ourinvest", "conglomerado": "e22a73ad-dcdd-5e58-b096-3fc785c81d5e" },
    "d28dfafa-41d6-426d-a8d7-5df28db17139": { "nome": "Ourocard", "conglomerado": "9415f224-9f58-56b5-af4c-085b4438e4eb" },
    "649ffe9a-503d-4635-a0fd-41f4b5135b6c": { "nome": "PagBank", "conglomerado": "21f306af-5a9a-5dc6-a8f3-f56ff394e7be" },
    "88d1cadd-caf0-4769-affe-b34e6abd8b7e": { "nome": "PagueVeloz", "conglomerado": "01843746-0350-4758-8647-f8c9c5aa86d8" },
    "66281209-b89c-40c8-9244-82c69ef01add": { "nome": "PARANÁ BANCO", "conglomerado": "9cbed331-1e64-5d5a-84aa-fc64758993ab" },
    "2f5909f4-65d0-4136-a888-ccb999e9ea4d": { "nome": "PARATI CFI", "conglomerado": "3a5ea40d-b088-5118-ac8d-869964bfd67a" },
    "b89b3096-5ff1-491a-b745-b5cc669125a2": { "nome": "Pay4Fun", "conglomerado": "9dbab347-34fb-4c30-a2f9-32e2e67d4b5a" },
    "b7a7ecd2-a93a-4715-b281-e79b0a388143": { "nome": "Pefisa", "conglomerado": "aaa29038-e09c-5210-afe4-132750a6157c" },
    "9d9ff069-de05-4749-bb54-f0b6d4592337": { "nome": "Pernambucanas", "conglomerado": "aaa29038-e09c-5210-afe4-132750a6157c" },
    "756b9782-d9d4-4f9b-9756-997eba0e2cbd": { "nome": "PicPay", "conglomerado": "c0f47d95-78e7-5f20-b0ea-ff8a75a44a76" },
    "be927760-d679-4c60-b5af-de2db2fa7bd6": { "nome": "PicPay Negócios", "conglomerado": "c0f47d95-78e7-5f20-b0ea-ff8a75a44a76" },
    "a553aa7d-b636-4ef8-bf0d-a955b428c9c5": { "nome": "Player’s Bank", "conglomerado": "9c721898-9ce0-50f1-bf85-05075557850b" },
    "3e7b5a81-ecbd-444e-8495-50ea7b954e0e": { "nome": "Porto Bank", "conglomerado": "9c721898-9ce0-50f1-bf85-05075557850b" },
    "10b4f3da-e04e-4904-9988-e93c8f141ab1": { "nome": "QI SCD", "conglomerado": "30e4d3c0-f0a8-53b8-95d3-0af6b2ffddee" },
    "66c11181-42ad-4a3b-894c-8db9b224874d": { "nome": "Quero-Quero PAG", "conglomerado": "486dbae5-2466-4592-9f30-efe1af447903" },
    "f11dd303-5bb9-44fc-b927-52d3346bcc35": { "nome": "RANDON", "conglomerado": "a1868c74-2df8-471e-ac93-ea12ae39eaa5" },
    "1ddc397d-26ef-4afe-b93a-f62502c3789f": { "nome": "Rapidium Bank", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "fa0b8ff7-f06a-43e8-bb62-5997772a6287": { "nome": "Realize", "conglomerado": "315af131-b651-4d60-884e-ae571774f450" },
    "158dfa02-fa59-4177-9bfb-b614220dd721": { "nome": "RecargaPay", "conglomerado": "63d4b5c5-1a5b-47a8-ac33-36609f934c87" },
    "22abeef9-e5a9-42c3-a9de-80bfa5727522": { "nome": "Rede", "conglomerado": "c5845a52-3db6-540b-b0c1-a8c60bf59637" },
    "dee2fb3b-3e5b-44d7-8c98-d36f56d6a6a7": { "nome": "Rede Celcoin", "conglomerado": "c55ceb2e-c9fb-4989-8ed1-39208d6d7951" },
    "10ee8292-41e0-43a2-a977-12835ace7396": { "nome": "Rendimento", "conglomerado": "3c13ff66-3972-5ce5-9e78-49cac18af52a" },
    "fde63db6-f775-44d3-ad88-406a1fb0a48d": { "nome": "Safra Empresas", "conglomerado": "709138dd-6e9d-5f96-bfff-69a5b2cb3ec0" },
    "98a03835-414b-45fb-af81-ca27f080ee62": { "nome": "Safra Financeira", "conglomerado": "709138dd-6e9d-5f96-bfff-69a5b2cb3ec0" },
    "bfd95599-61c0-45ca-90cb-5d6e71d4cf9a": { "nome": "Safra", "conglomerado": "709138dd-6e9d-5f96-bfff-69a5b2cb3ec0" },
    "6fa3b099-f9bd-4a76-82d4-5a51d3460ff8": { "nome": "SafraPay", "conglomerado": "709138dd-6e9d-5f96-bfff-69a5b2cb3ec0" },
    "134fbccb-d28d-4515-bc1e-7fdfb9b99ae9": { "nome": "Samaha Bank", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "3e3d765a-9ddc-48ba-96b4-120eca8bc047": { "nome": "Santander Cartões", "conglomerado": "b8d20b1b-e8a7-5099-8174-05ea48bcb566" },
    "f8338227-7036-41b6-a2ef-3dcacdda609a": { "nome": "Santander Corretora", "conglomerado": "9f1959f0-5fa8-54c7-a978-329994ffe3bd" },
    "c0523b75-d0f2-4811-a0e9-5d89ef80beba": { "nome": "Santander Crédito Imobiliário Empresas", "conglomerado": "b8d20b1b-e8a7-5099-8174-05ea48bcb566" },
    "b124508c-8b6f-4b4e-a10e-42920ae18a05": { "nome": "Santander Crédito Imobiliário", "conglomerado": "b8d20b1b-e8a7-5099-8174-05ea48bcb566" },
    "53870d50-ca83-406b-bf09-bf16d75bf632": { "nome": "Santander Financiamentos", "conglomerado": "f83bee4f-26df-53d7-8335-a8a6edd7e340" },
    "3f9a3d01-2445-4399-af36-cf3c5326bb8e": { "nome": "SEARA", "conglomerado": "c7ef81e9-f8e9-54bb-a845-7439ac3f0b7f" },
    "a606d3ac-d6fb-49f8-88af-46ef0326f6e4": { "nome": "Senff", "conglomerado": "9d056db2-97a6-5d55-8728-34923d018a8a" },
    "b35f5047-eaae-47ee-9e66-4ceab834b2fe": { "nome": "Shopee Dados", "conglomerado": "96748716-9b96-448c-a2b7-2abf9762af8e" },
    "99fb53a6-7da8-4482-ad40-209c0111c271": { "nome": "Shopee Pagamento", "conglomerado": "96748716-9b96-448c-a2b7-2abf9762af8e" },
    "c2d48e71-07af-4442-8c7d-c82d0eb45e5f": { "nome": "Sicoob", "conglomerado": "777b3ece-75ea-5fa7-a464-dd29b141e99e" },
    "6c8b9aed-8e24-4ad6-985f-213623a23be3": { "nome": "Sicredi", "conglomerado": "0da3f6e5-a748-55d1-b39f-1653df146729" },
    "3c4a5cda-712b-42df-8389-e9912cc6a6d5": { "nome": "Sisprime do Brasil", "conglomerado": "b185ecfd-53b1-51ac-86bf-51d6cd66d828" },
    "b909f992-301e-455d-a694-e4e806663350": { "nome": "Snob Bank", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "3d96f9e6-0f14-4d83-afd2-d8f8b8dcb9f5": { "nome": "Socinal S.A. CFI", "conglomerado": "cbabc7d7-249a-448a-8dab-2f82c5488018" },
    "a56e9c89-012a-4197-b0e3-ff37a1b07031": { "nome": "STONE PAGAMENTOS S.A.", "conglomerado": "a3cec8d6-65b1-529d-bac5-9892d0c4efa3" },
    "ba2c2bc8-8543-4113-8ba4-d7e9bf86b491": { "nome": "Sulcredi Abelardo Luz", "conglomerado": "b02ed954-c23f-5d69-a957-f44d4f73e1b1" },
    "b5ad172a-8d79-4640-847e-fa7ec880a26e": { "nome": "Sulcredi amplea", "conglomerado": "12b75f0d-43f5-54fb-a292-36da6141fceb" },
    "878b12a5-08e0-4df2-b248-c83b76937aa6": { "nome": "SumUp", "conglomerado": "50b67cd8-5f86-5f81-99b5-af83dae25c74" },
    "b096d65c-159f-4e3d-b23b-c7e62fc64479": { "nome": "Superdigital", "conglomerado": "bbfdd54c-2a82-5843-b4f0-20e7733ebf0c" },
    "0064406c-573b-4da7-af34-c89069877182": { "nome": "Superlogica SCD SA", "conglomerado": "df9fd49d-d71c-4980-b4d0-b7bb64c1cdea" },
    "d482cb6a-8884-4cdd-8049-4151071a946d": { "nome": "Testing", "conglomerado": "d2d325d6-af6c-45ce-89e3-a8569fed8a8e" },
    "75d4f12d-56ff-4059-9608-b403bc0ccd4b": { "nome": "Toro", "conglomerado": "2ef309cb-7e91-44c5-a426-554fb972a9c2" },
    "05cf863f-b573-4dce-a061-cb67eb78ca17": { "nome": "Travelex", "conglomerado": "6f516cdd-6a2e-5cd8-9a0d-c630a0f80bc8" },
    "10c49138-4774-41b2-9d1d-26b1026a4974": { "nome": "Tribanco", "conglomerado": "357eb23b-f14d-5323-936d-f5b47dcb0eb6" },
    "65065e6b-2154-4b73-bd32-b52a706fd97e": { "nome": "Trinus SCD", "conglomerado": "10cdce05-4d58-4b09-9da8-6637dee369dc" },
    "7f2249e4-8d3d-4133-8c19-4c54c62459fa": { "nome": "U4C", "conglomerado": "23f9e3dd-31a1-4eaf-a440-37711ad34e81" },
    "319b8d3c-ab1d-4c6a-bd6f-4b94faf4beed": { "nome": "Uber Conta by Digio", "conglomerado": "27aea8f6-2119-55f8-9553-5ad4b08eeb17" },
    "0fe513ea-fef1-464a-aa1a-46f3a88d21b4": { "nome": "UltraBank", "conglomerado": "e1d52399-a2a1-53be-a84b-085c1a94aac5" },
    "646b2dc7-3a9e-4d2e-9ded-665e7150d529": { "nome": "Unicred", "conglomerado": "3526aff7-18d3-52f9-9668-ddd4753ea09e" },
    "eaf49708-0c81-46bc-ac42-6b8378485544": { "nome": "Uniprime Central", "conglomerado": "18543a69-338d-5e5b-8aa3-dc640ef5f4a2" },
    "b643fac9-f432-4c67-9e81-cc006c37b1e6": { "nome": "Up.p SEP SA", "conglomerado": "e5b51083-adc2-5775-b0fc-02b263b1c40d" },
    "7586bfae-a239-47ff-b4d6-a22ab99e5964": { "nome": "Uzzipay IP S.A", "conglomerado": "4b6305f8-8060-4d96-920f-13b60b0a88fd" },
    "95b355de-fd37-4004-b726-0624ea736056": { "nome": "Volvo Car Financial Services", "conglomerado": "f83bee4f-26df-53d7-8335-a8a6edd7e340" },
    "45dc7a2e-a2f5-46d8-9eb4-6afac3c0d9c2": { "nome": "WHG", "conglomerado": "79717d71-0cf4-58f6-b2d0-370d5404d383" },
    "d3490ea1-f043-4942-ba79-29906e2bfa1b": { "nome": "Will Bank", "conglomerado": "275e4816-b225-47be-a9c1-a5eb3d0d2969" },
    "74f9cbfb-1016-4558-a78c-5a55814ce52a": { "nome": "Woop", "conglomerado": "0da3f6e5-a748-55d1-b39f-1653df146729" },
    "2ba35e89-a932-469f-85c5-4a0ba8b28304": { "nome": "ZEMA CFI S/A", "conglomerado": "e93badba-7da7-5cb8-8b85-88ddb2fb8bd7" }
};

const ISPB_BASE_STORAGE_KEY = 'fvp-brand-ispb-base-v1';
let brandIspbBase = [];

function loadStoredIspbBase() {
    try {
        const parsed = JSON.parse(localStorage.getItem(ISPB_BASE_STORAGE_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
        return [];
    }
}

function normalizeLookupText(value) {
    return String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '');
}

function normalizeAsId(value) {
    const text = String(value || '').trim().toLowerCase();
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(text) ? text : '';
}

function normalizeIspb(value) {
    const digits = String(value || '').replace(/\D/g, '');
    if (!digits) return '';
    return digits.length < 8 ? digits.padStart(8, '0') : digits;
}

function findColumnKey(row, candidates) {
    const normalizedCandidates = candidates.map(normalizeLookupText);
    return Object.keys(row || {}).find(key => {
        const normalizedKey = normalizeLookupText(key);
        return normalizedCandidates.some(candidate => normalizedKey === candidate || normalizedKey.includes(candidate));
    });
}

function rowsToIspbBase(rows) {
    const entries = [];

    rows.forEach(row => {
        const asIdKey = findColumnKey(row, ['as-id', 'asid', 'auth server id', 'authorisation server id']);
        const brandKey = findColumnKey(row, ['marca', 'brand', 'instituicao', 'institution']);
        const conglomerateKey = findColumnKey(row, ['conglomerado', 'conglomerate', 'grupo']);
        const ispbKey = findColumnKey(row, ['ispb']);
        const accountTypeKey = findColumnKey(row, ['tipo de conta', 'account type']);

        const asId = normalizeAsId(row[asIdKey]);
        const brand = String(row[brandKey] || '').trim();
        const conglomerate = String(row[conglomerateKey] || '').trim();
        const ispb = normalizeIspb(row[ispbKey]);
        const accountType = String(row[accountTypeKey] || '').trim();

        if (!ispb || (!asId && !brand && !conglomerate)) return;

        entries.push({
            asId,
            brand,
            conglomerate,
            ispb,
            accountType,
            brandKey: normalizeLookupText(brand),
            conglomerateKey: normalizeLookupText(conglomerate)
        });
    });

    return entries;
}

function updateIspbBaseStatus() {
    const status = document.getElementById('ispbBaseStatus');
    if (!status) return;

    if (brandIspbBase.length) {
        const uniqueIspbs = new Set(brandIspbBase.map(item => item.ispb).filter(Boolean)).size;
        status.textContent = `Base local carregada: ${brandIspbBase.length} vinculo(s), ${uniqueIspbs} ISPB(s) unico(s).`;
    } else {
        status.textContent = 'Base local de ISPB nao encontrada. A validacao seguira apenas com os dados do log.';
    }
}

function initializeIspbBase() {
    const customBase = loadStoredIspbBase();
    if (customBase.length) {
        brandIspbBase = customBase;
    } else {
        brandIspbBase = rowsToIspbBase(window.DEFAULT_ISPB_ROWS || []);
    }
    updateIspbBaseStatus();
}

async function handleIspbBaseUpload(file) {
    if (!file) return;
    const status = document.getElementById('ispbBaseStatus');

    if (!window.XLSX) {
        if (status) status.textContent = 'Biblioteca XLSX indisponivel. Verifique a conexao e tente novamente.';
        return;
    }

    try {
        if (status) status.textContent = `Lendo ${file.name}...`;
        const buffer = await file.arrayBuffer();
        const workbook = XLSX.read(buffer, { type: 'array' });
        const rows = workbook.SheetNames.flatMap(sheetName => {
            const sheet = workbook.Sheets[sheetName];
            return XLSX.utils.sheet_to_json(sheet, { defval: '', raw: false });
        });

        brandIspbBase = rowsToIspbBase(rows);
        localStorage.setItem(ISPB_BASE_STORAGE_KEY, JSON.stringify(brandIspbBase));
        updateIspbBaseStatus();
    } catch (error) {
        console.error('Falha ao carregar base ISPB:', error);
        if (status) status.textContent = 'Nao foi possivel ler a planilha de ISPB.';
    }
}

function findIspbCandidatesForBrand(meta, registeredBrand) {
    if (!brandIspbBase.length) return [];

    const asId = normalizeAsId(meta?.asId);
    let candidates = asId ? brandIspbBase.filter(item => item.asId === asId) : [];
    if (candidates.length) return candidates;

    const names = [
        registeredBrand?.nome,
        meta?.institutionName,
        meta?.alias
    ].map(normalizeLookupText).filter(Boolean);

    if (!names.length) return [];

    return brandIspbBase.filter(item => {
        return names.some(name =>
            (item.brandKey && (item.brandKey.includes(name) || name.includes(item.brandKey))) ||
            (item.conglomerateKey && (item.conglomerateKey.includes(name) || name.includes(item.conglomerateKey)))
        );
    });
}

function buildIspbValidation(meta, registeredBrand, icons) {
    const userIspb = normalizeIspb(meta?.creditor?.creditorAccountIspb);

    if (!userIspb) {
        return {
            passed: true,
            html: `<div class="validation-box warning">${icons.warning}<div><strong>ISPB nao informado:</strong> o log nao trouxe o campo <b>creditorAccountIspb</b> para identificar a instituicao da conta usada no teste.</div></div>`
        };
    }

    if (!brandIspbBase.length) {
        return {
            passed: true,
            html: `<div class="validation-box warning">${icons.warning}<div><strong>Base ISPB indisponivel:</strong> a base local nao foi carregada para identificar a instituicao do ISPB <b>${escapeHtml(userIspb)}</b>.</div></div>`
        };
    }

    const matches = brandIspbBase.filter(item => item.ispb === userIspb);
    if (!matches.length) {
        return {
            passed: true,
            html: `<div class="validation-box warning">${icons.warning}<div><strong>ISPB sem referencia:</strong> o ISPB <b>${escapeHtml(userIspb)}</b> nao foi localizado na base local de instituicoes.</div></div>`
        };
    }

    const uniqueInstitutions = [];
    const seen = new Set();
    matches.forEach(item => {
        const key = `${item.brand}|${item.conglomerate}|${item.accountType}`;
        if (seen.has(key)) return;
        seen.add(key);
        uniqueInstitutions.push(item);
    });

    const institutionText = uniqueInstitutions
        .slice(0, 6)
        .map(item => {
            const brand = item.brand || item.conglomerate || 'Instituicao nao informada';
            const details = [
                item.conglomerate && item.conglomerate !== brand ? `Conglomerado: ${item.conglomerate}` : '',
                item.accountType ? `Tipo de conta: ${item.accountType}` : ''
            ].filter(Boolean).join(' | ');
            return `${brand}${details ? ` (${details})` : ''}`;
        })
        .join(' | ');
    const extraCount = uniqueInstitutions.length > 6 ? ` + ${uniqueInstitutions.length - 6} outro(s) vinculo(s)` : '';

    return {
        passed: true,
        html: `<div class="validation-box success">${icons.success}<div><strong>ISPB Identificado:</strong> o ISPB usado na conta (<b>${escapeHtml(userIspb)}</b>) pertence a <b>${escapeHtml(uniqueInstitutions[0].brand || uniqueInstitutions[0].conglomerate || 'instituicao localizada')}</b>.<br><span class="validation-detail">${escapeHtml(institutionText + extraCount)}</span></div></div>`
    };
}

// -------------------------------------------------------------
// TRAVA DE MESMO ISPB (Sweeping Accounts / Jornada Otimizada)
// -------------------------------------------------------------
// Nesses planos o dinheiro sai da conta do usuário na instituição testada (debtor, identificada pelo AS-ID)
// para uma conta do próprio usuário em OUTRA instituição (creditor). Se as duas forem o mesmo banco (mesmo ISPB),
// a jornada não faz sentido e o teste precisa ser reexecutado.
// Lista fechada de módulos: somente estes testes recebem a trava.
const SAME_ISPB_GUARDED_PLANS = [
    {
        label: 'Sweeping Accounts (fvp_automatic-payments_api_sweeping-accounts)',
        modules: [
            'fvp_automatic-payments_api_sweeping-accounts-core_test-module_v2',
            'fvp_automatic-payments_api_sweeping-accounts-totalAllowedAmount_test-module_v2'
        ]
    },
    {
        label: 'Optimised Journey - v1.0 - Automatic Payments API - v2.2.0 - Open FVP',
        modules: [
            'fvp-optimised-journey_sweeping_payments-balances_test-module-v1',
            'fvp-optimised-journey_sweeping_revoked-consent_payments_test-module-v1',
            'fvp-optimised-journey_sweeping_revoked-recurring-consent_test-module-v1',
            'fvp-optimised-journey_sweeping_invalid-par_test-module-v1',
            'fvp-optimised-journey_sweeping_invalid-request_test-module-v1'
        ]
    },
    {
        label: 'Optimised Journey - v1.0 - Core - Open FVP',
        modules: [
            'fvp-optimised-journey_automatic-pix_test-module-v1',
            'fvp-optimised-journey_invalid-permissions_test-module-v1',
            'fvp-optimised-journey_payments_test-module-v1'
        ]
    },
    {
        label: 'Optimised Journey - v1.0 - Enrollments API - v2.2.0 - Open FVP',
        modules: [
            'fvp-optimised-journey_enrollments-balances_test-module-v1',
            'fvp-optimised-journey_enrollments_revoked-consent_payments_test-module-v1',
            'fvp-optimised-journey_enrollments_revoked-enrollment_test-module-v1',
            'fvp-optimised-journey_enrollments-invalid-request_test-module-v1',
            'fvp-optimised-journey_enrollments-invalid_par_test-module-v1'
        ]
    }
];

// Comparação sem diferenciar maiúsculas, hífen e underscore (ex.: "invalid-par" x "invalid_par").
const normalizeModuleName = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');

function findSameIspbGuardedPlan(fileName, meta) {
    const sources = [meta?.testName, fileName, meta?.planName, meta?.alias]
        .filter(value => value && value !== 'Não encontrado')
        .map(normalizeModuleName);
    if (!sources.length) return null;

    for (const plan of SAME_ISPB_GUARDED_PLANS) {
        const module = plan.modules.find(name => {
            const key = normalizeModuleName(name);
            return sources.some(source => source === key || source.includes(key));
        });
        if (module) return { label: `${plan.label} — ${module}`, module };
    }
    return null;
}

function buildSameIspbGuard(fileName, meta, registeredBrand, icons) {
    const plan = findSameIspbGuardedPlan(fileName, meta);
    if (!plan) return { applies: false, blocked: false, html: '' };

    const creditorIspb = normalizeIspb(meta?.creditor?.creditorAccountIspb);
    // Só o vínculo exato pelo AS-ID: a busca por nome gera falsos vínculos (ex.: "Crefisa" casa com "Efí").
    const debtorAsId = normalizeAsId(meta?.asId);
    const debtorEntries = debtorAsId ? brandIspbBase.filter(item => item.asId === debtorAsId) : [];
    const debtorIspbs = [...new Set(debtorEntries.map(item => item.ispb).filter(Boolean))];
    const planText = `<span class="validation-detail">Plano sob a regra: ${escapeHtml(plan.label)}</span>`;

    if (!creditorIspb || !debtorIspbs.length) {
        const missing = !creditorIspb
            ? 'o log não trouxe o <b>creditorAccountIspb</b>'
            : `o AS-ID <b>${escapeHtml(meta?.asId || '')}</b> não tem ISPB vinculado na base local`;
        return {
            applies: true,
            blocked: false,
            html: `<div class="validation-box warning">${icons.warning}<div><strong>Conferência Debtor x Creditor não realizada:</strong> ${missing}. Confira manualmente se as contas não são da mesma instituição.<br>${planText}</div></div>`
        };
    }

    if (debtorIspbs.includes(creditorIspb)) {
        const sameBank = debtorEntries.find(item => item.ispb === creditorIspb);
        const bankName = sameBank?.brand || sameBank?.conglomerate || registeredBrand?.nome || 'mesma instituição';
        return {
            applies: true,
            blocked: true,
            // Dados do pop-up de erro (exibido no lugar da caixa no card).
            alert: {
                fileName,
                testName: meta?.testName && meta.testName !== 'Não encontrado' ? meta.testName : plan.module,
                planLabel: plan.label,
                creditorIspb,
                bankName,
                asId: meta?.asId || ''
            },
            html:`<div class="validation-box error">${icons.error}<div><strong>Teste inválido — Debtor e Creditor no mesmo banco:</strong> a conta creditor configurada (ISPB <b>${escapeHtml(creditorIspb)}</b>) pertence à mesma instituição do AS-ID testado (<b>${escapeHtml(bankName)}</b>). Nesta jornada o dinheiro deve ir para uma conta do usuário em <b>outra</b> instituição.<span class="validation-note"><b>Reexecute o teste</b> configurando uma conta creditor de outro banco (ISPB diferente de ${escapeHtml(creditorIspb)}).</span>${planText}</div></div>`
        };
    }

    return {
        applies: true,
        blocked: false,
        html: `<div class="validation-box success">${icons.success}<div><strong>Debtor x Creditor em instituições distintas:</strong> ISPB creditor <b>${escapeHtml(creditorIspb)}</b> difere do(s) ISPB(s) do AS-ID testado (${escapeHtml(debtorIspbs.join(', '))}).<br>${planText}</div></div>`
    };
}

const ispbBaseInput = document.getElementById('ispbBaseInput');
const ispbBaseBtn = document.getElementById('ispbBaseBtn');
ispbBaseBtn?.addEventListener('click', () => ispbBaseInput?.click());
ispbBaseInput?.addEventListener('change', event => handleIspbBaseUpload(event.target.files?.[0]));
initializeIspbBase();

// -------------------------------------------------------------
// ESTADO GLOBAL & DASHBOARD INTERATIVO
// -------------------------------------------------------------
let dashboardStats = { all: 0, passed: 0, failed: 0 };
let currentFilter = 'all';
const resultsHeader = document.getElementById('resultsHeader');
const countAll = document.getElementById('countAll');
const countPassed = document.getElementById('countPassed');
const countFailed = document.getElementById('countFailed');
const clearBtn = document.getElementById('clearBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
let activeOperationalTests = [];

const operationalTestRules = [
    {
        id: 'automatic-payments_api_automatic-pix-scheduling_1-2_test-module_v2-2',
        name: 'Automatic Pix Scheduling — Automatic Payments v2.2',
        balance: 'R$ 1,00 disponível antes da liquidação em D+2.',
        timeline: [['D+0', 'Criação e autorização, sem débito'], ['D+1', 'Sem débito'], ['D+2', 'Liquidação de R$ 1,00'], ['D+3', 'Validação pelo teste 2-2, sem novo débito']],
        notes: ['Total esperado: R$ 1,00.', 'Verificar cheque especial ou limite ativo, pois ele pode financiar a liquidação.']
    },
    {
        id: 'automatic-payments_api_automatic-pix-scheduling-retry_1-3_test-module_v2-2',
        name: 'Automatic Pix Scheduling Retry — Automatic Payments v2.2',
        balance: 'A conta deve permanecer com R$ 0,00 entre D+0 e D+2.',
        timeline: [['D+0', 'Conta sem saldo'], ['D+1', 'Conta sem saldo'], ['D+2', 'Conta sem saldo'], ['D+3', 'Saldo indiferente']],
        notes: ['Total esperado: R$ 0,00.', 'Cheque especial e limites devem estar desabilitados. Qualquer crédito entre D+0 e D+2 pode invalidar o cenário.']
    },
    {
        id: 'automatic-payments_api_automatic-pix-scheduling-successful-retry_1-3_test-module_v2-2',
        name: 'Automatic Pix Scheduling Successful Retry — Automatic Payments v2.2',
        balance: 'R$ 0,00 entre D+0 e D+2; disponibilizar R$ 1,00 antes da tentativa em D+3.',
        timeline: [['D+0', 'Conta sem saldo'], ['D+1', 'Conta sem saldo'], ['D+2', 'Conta sem saldo'], ['D+3', 'Crédito e liquidação de R$ 1,00']],
        notes: ['Anexar a evidência do agendamento do crédito originado em outra instituição.', 'Cheque especial e limites devem estar desabilitados.']
    },
    {
        id: 'enrollments_api_automatic-payments_automatic-pix-scheduling_1-2_test-module_v2-2',
        name: 'Automatic Pix Scheduling — Enrollments v2.2',
        balance: 'R$ 1,00 disponível antes da liquidação em D+2.',
        timeline: [['D+0', 'Criação e autorização via JSR, sem débito'], ['D+1', 'Sem débito'], ['D+2', 'Liquidação de R$ 1,00'], ['D+3', 'Validação, sem novo débito']],
        notes: ['Total esperado: R$ 1,00.', 'Verificar cheque especial ou limite ativo.']
    },
    {
        id: 'enrollments_api_payments_scheduled-pix-verification_1-2_test-module_v4',
        name: 'Scheduled Pix Verification — Enrollments v4',
        balance: 'Saldo mínimo de R$ 2,00 antes de D+1.',
        timeline: [['D+0', 'Sem débito'], ['D+1', 'Liquidação de R$ 1,00'], ['D+2', 'Liquidação de R$ 1,00'], ['D+3', 'Apenas validação']],
        notes: ['Total esperado: R$ 2,00.', 'A execução utiliza Jornada sem Redirecionamento (JSR).']
    },
    {
        id: 'payments_api_scheduled-pix-verification_1-2_test-module_v4',
        name: 'Scheduled Pix Verification — Payments v4.0.1',
        balance: 'Saldo mínimo de R$ 2,00 antes de D+1.',
        timeline: [['D+0', 'Sem débito'], ['D+1', 'Liquidação de R$ 1,00'], ['D+2', 'Liquidação de R$ 1,00'], ['D+3', 'Validação pelo teste 2-2']],
        notes: ['Total esperado: R$ 2,00.', 'A versão v4.0.1 está prevista para descontinuação em agosto de 2026.']
    },
    {
        id: 'payments_api_scheduled-pix-verification_1-2_test-module_v5',
        name: 'Scheduled Pix Verification — Payments v5.0.1',
        balance: 'Saldo mínimo de R$ 2,00 antes de D+1.',
        timeline: [['D+0', 'Sem débito'], ['D+1', 'Liquidação de R$ 1,00'], ['D+2', 'Liquidação de R$ 1,00'], ['D+3', 'Validação pelo teste 2-2']],
        notes: ['Total esperado: R$ 2,00.', 'A indisponibilidade de saldo em D+1 ou D+2 pode comprometer a validação final.']
    }
];

const operationalModalHtml = `
<div id="operationalRulesModal" class="operational-modal" aria-hidden="true">
    <div class="operational-modal-card">
        <button type="button" id="operationalModalClose" class="operational-modal-close" aria-label="Fechar">${lucideIcon('x', 20)}</button>
        <h2>Orientações para teste de longa duração</h2>
        <div id="operationalTestSelectorWrap">
            <label for="operationalTestSelector">Teste operacional</label>
            <select id="operationalTestSelector"></select>
        </div>
        <div id="operationalRuleContent"></div>
    </div>
</div>`;

const operationalRulesModal = document.getElementById('operationalRulesModal');
const operationalModalClose = document.getElementById('operationalModalClose');
const operationalTestSelector = document.getElementById('operationalTestSelector');
const operationalTestSelectorWrap = document.getElementById('operationalTestSelectorWrap');
const operationalRuleContent = document.getElementById('operationalRuleContent');

function findOperationalRule(testName) {
    const normalized = String(testName || '').toLowerCase();
    return operationalTestRules.find(rule => normalized.includes(rule.id.toLowerCase())) || null;
}

function renderOperationalRule(rule) {
    if (!rule) return;
    operationalRuleContent.innerHTML = `
        <h3>${escapeHtml(rule.name)}</h3>
        <p class="operational-balance"><strong>Regra de saldo:</strong> ${escapeHtml(rule.balance)}</p>
        <div class="operational-timeline">
            ${rule.timeline.map(([day, behavior]) => `
                <div><strong>${escapeHtml(day)}</strong><span>${escapeHtml(behavior)}</span></div>
            `).join('')}
        </div>
        <ul>${rule.notes.map(note => `<li>${escapeHtml(note)}</li>`).join('')}</ul>
        <code class="operational-test-id">${escapeHtml(rule.id)}</code>
    `;
}

function openOperationalRulesModal() {
    if (!activeOperationalTests.length) return;
    operationalTestSelector.innerHTML = activeOperationalTests
        .map(rule => `<option value="${escapeHtml(rule.id)}">${escapeHtml(rule.name)}</option>`)
        .join('');
    operationalTestSelectorWrap.style.display = activeOperationalTests.length > 1 ? 'block' : 'none';
    renderOperationalRule(activeOperationalTests[0]);
    operationalRulesModal.classList.add('active');
    operationalRulesModal.setAttribute('aria-hidden', 'false');
}

operationalTestSelector?.addEventListener('change', () => {
    renderOperationalRule(activeOperationalTests.find(rule => rule.id === operationalTestSelector.value));
});
operationalModalClose?.addEventListener('click', () => operationalRulesModal.classList.remove('active'));
operationalRulesModal?.addEventListener('click', event => {
    if (event.target === operationalRulesModal) operationalRulesModal.classList.remove('active');
});

function updateScoreboard() {
    if (dashboardStats.all > 0 && resultsHeader) {
        resultsHeader.style.display = 'flex';
    } else if (resultsHeader) {
        resultsHeader.style.display = 'none';
    }
    
    if(countAll) countAll.textContent = dashboardStats.all;
    if(countPassed) countPassed.textContent = dashboardStats.passed;
    if(countFailed) countFailed.textContent = dashboardStats.failed;
    
    applyFilter();
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        const target = e.currentTarget;
        target.classList.add('active');
        currentFilter = target.getAttribute('data-filter');
        applyFilter();
    });
});

function applyFilter() {
    const reports = document.querySelectorAll('.file-report');
    reports.forEach(report => {
        const status = report.getAttribute('data-status');
        if (currentFilter === 'all' || currentFilter === status) {
            report.classList.remove('hidden');
        } else {
            report.classList.add('hidden');
        }
    });
}

if(clearBtn) {
    clearBtn.addEventListener('click', () => {
        document.getElementById('resultsContainer').innerHTML = `<div class="empty-state"><p>Nenhum log processado ainda. Aguardando envio...</p></div>`;
        dashboardStats = { all: 0, passed: 0, failed: 0 };
        updateScoreboard();
        window.evidenceGalleries = {}; 
    });
}

// -------------------------------------------------------------
// INJETANDO O MODAL NO DOM DINAMICAMENTE (LIGHTBOX)
// -------------------------------------------------------------
const modalHTML = `
<div id="lightboxModal" class="lightbox-modal">
    <button type="button" id="lightboxClose" class="lightbox-close" aria-label="Fechar">${lucideIcon('x', 20)}</button>
    <button type="button" id="lightboxPrev" class="lightbox-nav lightbox-prev" aria-label="Imagem anterior">${lucideIcon('chevron-left', 20)}</button>
    <img id="lightboxImg" class="lightbox-content" src="">
    <div id="lightboxCaption" class="lightbox-caption"></div>
    <button type="button" id="lightboxNext" class="lightbox-nav lightbox-next" aria-label="Próxima imagem">${lucideIcon('chevron-right', 20)}</button>
</div>`;
document.body.insertAdjacentHTML('beforeend', modalHTML);

const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

window.evidenceGalleries = {}; 
let currentGalleryId = null;
let currentImageIndex = 0;

window.openLightbox = function(galleryId, index) {
    currentGalleryId = galleryId;
    currentImageIndex = index;
    updateLightbox();
    lightboxModal.classList.add('active');
};

function updateLightbox() {
    const gallery = window.evidenceGalleries[currentGalleryId];
    if(!gallery || gallery.length === 0) return;
    const img = gallery[currentImageIndex];
    lightboxImg.src = img.url;
    lightboxCaption.textContent = `${img.nome} (${currentImageIndex + 1} de ${gallery.length})`;
}

lightboxClose.addEventListener('click', () => lightboxModal.classList.remove('active'));
lightboxModal.addEventListener('click', (e) => { if(e.target === lightboxModal) lightboxModal.classList.remove('active'); });

lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    const gallery = window.evidenceGalleries[currentGalleryId];
    currentImageIndex = (currentImageIndex - 1 + gallery.length) % gallery.length;
    updateLightbox();
});
lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    const gallery = window.evidenceGalleries[currentGalleryId];
    currentImageIndex = (currentImageIndex + 1) % gallery.length;
    updateLightbox();
});

document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') lightboxModal.classList.remove('active');
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
});

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function stripHtmlTags(value) {
    return decodeHtmlEntities(String(value || ''))
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function truncateText(value, max = 220) {
    const text = stripHtmlTags(value || '');
    if (!text) return '';
    return text.length > max ? `${text.slice(0, max)}…` : text;
}

function extractLogItems(htmlString) {
    const itemRegex = /<div class="log-item">[\s\S]*?<table[\s\S]*?<\/table>\s*<\/div>/gi;
    const resultRegex = /<span class="label result-([a-z]+)">/i;
    const sourceRegex = /<div class="log-src">([\s\S]*?)<\/div>/i;
    const messageRegex = /<div class="log-msg">([\s\S]*?)<\/div>/i;
    const moreRegex = /<div class="more(?:\s+collapse)?".*?>([\s\S]*?)<\/div>\s*<\/td>\s*<\/tr>/i;
    const detailRegex = /<td[^>]*class=["']more-key["'][^>]*>\s*([^<]+?)\s*<\/td>[\s\S]*?<td[^>]*class=["']more-value["'][^>]*>[\s\S]*?<pre[^>]*class=["'][^"']*more-(?:text|json|jwt)[^"']*["'][^>]*>([\s\S]*?)<\/pre>/gi;
    const items = [];
    let match;

    while ((match = itemRegex.exec(htmlString)) !== null) {
        const rawHtml = match[0];
        const detailsHtml = rawHtml.match(moreRegex)?.[1] || '';
        const details = [];
        let detailMatch;

        while ((detailMatch = detailRegex.exec(detailsHtml)) !== null) {
            details.push({
                key: decodeHtmlEntities(stripHtmlTags(detailMatch[1] || '')).trim(),
                value: decodeHtmlEntities(stripHtmlTags(detailMatch[2] || '')).trim()
            });
        }

        items.push({
            rawHtml,
            text: stripHtmlTags(rawHtml),
            result: rawHtml.match(resultRegex)?.[1]?.toLowerCase() || '',
            source: decodeHtmlEntities(stripHtmlTags(rawHtml.match(sourceRegex)?.[1] || '')).trim(),
            message: decodeHtmlEntities(stripHtmlTags(rawHtml.match(messageRegex)?.[1] || '')).trim(),
            details
        });
    }

    return items;
}

function isErrorLogItem(item) {
    if (!item) return false;
    if (item.result === 'failure' || item.result === 'interrupted') return true;
    if (item.result === 'success' || item.result === 'info') return false;

    const text = `${item.source || ''} ${item.message || ''} ${item.text || ''}`.toLowerCase();
    if (/no error|without error|error is not present/i.test(text)) return false;
    return /(?:exception|failed|fatal|timeout|invalid|unauthorized|forbidden|bad request|http\s*[45]\d\d|status\s*[:=]\s*[45]\d\d|interrupted)/i.test(text);
}

function hasResponseData(item) {
    if (!item || !Array.isArray(item.details)) return false;
    return item.details.some(detail => /(?:^|_)(response|body|body_json|response_headers|response_body|access_token|id_token)(?:$|_)/i.test(detail.key));
}

function hasRequestData(item) {
    if (!item || !Array.isArray(item.details)) return false;
    return item.details.some(detail => /(?:^|_)(request_method|request_headers|request_body|request_uri|url|resourceUrl|consentUrl|protected_resource_url|endpoint)(?:$|_)/i.test(detail.key));
}

function findScopedErrorData(htmlString) {
    const items = extractLogItems(htmlString);
    const firstErrorIndex = items.findIndex(isErrorLogItem);
    const firstErrorItem = firstErrorIndex >= 0 ? items[firstErrorIndex] : null;
    let responseItem = null;
    let requestItem = null;

    if (firstErrorIndex > 0) {
        for (let index = firstErrorIndex - 1; index >= 0; index -= 1) {
            if (!responseItem && hasResponseData(items[index])) {
                responseItem = items[index];
            }
            if (!requestItem && hasRequestData(items[index])) {
                requestItem = items[index];
            }
            if (responseItem && requestItem) {
                break;
            }
        }
    }

    return { items, firstErrorItem, responseItem, requestItem };
}

function cleanBulletSummary(text) {
    return (text || '').replace(/^\s*-\s*/, '').trim();
}

function isGenericFailureSummary(text) {
    const normalized = cleanBulletSummary(text).toLowerCase();
    if (!normalized) return true;
    return [
        'setup done',
        'test was interrupted before it could complete',
        'o modulo de teste foi interrompido fatalmente pelo fvp',
        'requested to stop via the conformance suite api'
    ].some(item => normalized.includes(item));
}

function getDetailValue(details, keyPattern) {
    if (!Array.isArray(details)) return '';
    const detail = details.find(item => keyPattern.test(item.key || ''));
    return detail?.value || '';
}

function parseStructuredValue(rawValue) {
    if (!rawValue) return null;
    const text = String(rawValue).trim();
    if (!text) return null;
    if (!/^[\[{]/.test(text)) return null;
    try {
        return JSON.parse(text);
    } catch (_) {
        return null;
    }
}

function normalizeHeaderMap(headersValue) {
    const parsed = parseStructuredValue(headersValue);
    if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') return {};
    return Object.keys(parsed).reduce((acc, key) => {
        acc[String(key).toLowerCase()] = parsed[key];
        return acc;
    }, {});
}

function inferEndpointFamily(url) {
    const source = String(url || '').toLowerCase();
    if (!source) return '';
    const families = [
        'resources', 'consents', 'accounts', 'customers', 'credit-cards-accounts',
        'financings', 'invoice-financings', 'loans', 'unarranged-accounts-overdraft',
        'payments', 'enrollments', 'automatic-payments', 'sweeping', 'pix', 'funds',
        'investments', 'bank-fixed-incomes', 'credit-fixed-incomes', 'variable-incomes',
        'treasure-titles', 'exchanges'
    ];

    return families.find(family => source.includes(`/${family}`) || source.includes(family)) || '';
}

function inferScenarioMetadata(fileName, testName = '') {
    const source = `${fileName || ''} ${testName || ''}`.toLowerCase();
    const apiFamily = inferEndpointFamily(source) ||
        (source.includes('sweeping') ? 'sweeping' : '') ||
        (source.includes('enrollment') ? 'enrollments' : '') ||
        (source.includes('consent') ? 'consents' : '') ||
        (source.includes('payment') ? 'payments' : '') ||
        (source.includes('pix') ? 'pix' : '');

    let scenarioLabel = '';
    if (source.includes('invalid par') || source.includes('invalid-par')) scenarioLabel = 'Fluxo com PAR invalido';
    else if (source.includes('invalid request') || source.includes('invalid-request')) scenarioLabel = 'Fluxo com request invalido';
    else if (source.includes('automatic')) scenarioLabel = 'Jornada automatica';
    else if (source.includes('happy path')) scenarioLabel = 'Happy path';

    const segment = source.includes(' pj ') || source.includes('- pj -') ? 'PJ' : source.includes(' pf ') || source.includes('- pf -') ? 'PF' : '';

    return { apiFamily, scenarioLabel, segment };
}

function buildBodyHighlights(parsedBody) {
    if (!parsedBody || typeof parsedBody !== 'object') return [];
    const highlights = [];
    const candidateEntries = [
        ['code', parsedBody.code],
        ['title', parsedBody.title],
        ['detail', parsedBody.detail],
        ['message', parsedBody.message],
        ['status', parsedBody.status],
        ['brandId', parsedBody.brandId],
        ['consentId', parsedBody.consentId || parsedBody.data?.consentId],
        ['paymentId', parsedBody.paymentId || parsedBody.data?.paymentId],
        ['enrollmentId', parsedBody.enrollmentId || parsedBody.data?.enrollmentId],
        ['interactionId', parsedBody.interactionId || parsedBody.meta?.interactionId]
    ];

    candidateEntries.forEach(([key, value]) => {
        if (value !== undefined && value !== null && String(value).trim() !== '') {
            highlights.push({ key, value: typeof value === 'string' ? value : JSON.stringify(value) });
        }
    });

    if (Array.isArray(parsedBody.errors)) {
        parsedBody.errors.slice(0, 3).forEach((errorItem, index) => {
            if (errorItem && typeof errorItem === 'object') {
                const detail = errorItem.detail || errorItem.title || errorItem.code || JSON.stringify(errorItem);
                highlights.push({ key: `errors[${index}]`, value: String(detail) });
            }
        });
    }

    return highlights;
}

function buildErrorDetailHighlights(details) {
    if (!Array.isArray(details)) return [];
    return details
        .filter(item => item && item.key && item.value && !/^createdon$/i.test(item.key))
        .slice(0, 5)
        .map(item => ({ key: item.key, value: item.value }));
}

function findLatestOperationalItem(items, predicate) {
    if (!Array.isArray(items)) return null;
    for (let index = items.length - 1; index >= 0; index -= 1) {
        if (predicate(items[index])) return items[index];
    }
    return null;
}

function getResponseContext(responseItem, requestItem = null) {
    if (!responseItem && !requestItem) {
        return {
            source: '',
            message: '',
            statusCode: '',
            body: '',
            headers: '',
            endpointUrl: '',
            requestMethod: '',
            requestBody: '',
            requestHeaders: '',
            protectedResourceUrl: '',
            endpointFamily: '',
            requestId: '',
            interactionId: '',
            bodyParsed: null,
            bodyHighlights: []
        };
    }

    const responseDetails = responseItem?.details || [];
    const requestDetails = requestItem?.details || responseDetails;
    const responseHeaders = getDetailValue(responseDetails, /^response_headers$/i);
    const requestHeaders = getDetailValue(requestDetails, /^request_headers$/i);
    const body = getDetailValue(responseDetails, /^(body_json|response_body|body)$/i);
    const bodyParsed = parseStructuredValue(body);
    const normalizedHeaders = normalizeHeaderMap(responseHeaders);
    const normalizedRequestHeaders = normalizeHeaderMap(requestHeaders);
    const endpointUrl =
        getDetailValue(responseDetails, /^(protected_resource_url|endpoint|resourceUrl|url|request_uri|uri|consentUrl)$/i) ||
        getDetailValue(requestDetails, /^(protected_resource_url|endpoint|resourceUrl|url|request_uri|uri|consentUrl)$/i) ||
        getDetailValue(responseDetails, /_url$/i) ||
        getDetailValue(requestDetails, /_url$/i);
    const interactionId =
        normalizedHeaders['x-fapi-interaction-id'] ||
        normalizedHeaders['interaction-id'] ||
        bodyParsed?.meta?.interactionId ||
        bodyParsed?.interactionId ||
        '';

    return {
        source: responseItem?.source || requestItem?.source || '',
        message: responseItem?.message || requestItem?.message || '',
        statusCode: getDetailValue(responseDetails, /^response_status_code$/i),
        body,
        headers: responseHeaders,
        endpointUrl,
        requestMethod: getDetailValue(requestDetails, /^request_method$/i),
        requestBody: getDetailValue(requestDetails, /^request_body$/i),
        requestHeaders,
        protectedResourceUrl: getDetailValue(responseDetails, /^protected_resource_url$/i) || getDetailValue(requestDetails, /^protected_resource_url$/i),
        endpointFamily: inferEndpointFamily(endpointUrl),
        requestId: normalizedHeaders['request-id'] || normalizedHeaders['x-request-id'] || normalizedRequestHeaders['request-id'] || '',
        interactionId,
        bodyParsed,
        bodyHighlights: buildBodyHighlights(bodyParsed)
    };
}

function classifyRootCause(summary, technicalError, responseContext, scopedData) {
    const combinedText = [
        summary,
        technicalError,
        responseContext.statusCode,
        responseContext.body,
        responseContext.headers,
        scopedData?.firstErrorItem?.source || '',
        scopedData?.responseItem?.source || ''
    ].join(' ').toLowerCase();

    if (/401|unauthorized/.test(combinedText)) {
        return { code: 'auth', label: 'Autenticacao ou token invalido' };
    }
    if (/requested to stop via the conformance suite api|test was interrupted before it could complete/.test(combinedText)) {
        return { code: 'interrupted_suite', label: 'Interrupcao solicitada pela suite' };
    }
    if (/403|forbidden|scope|permission/.test(combinedText)) {
        return { code: 'permission', label: 'Escopo ou permissao insuficiente' };
    }
    if (/404|not[_\s-]*found/.test(combinedText)) {
        return { code: 'not_found', label: 'Endpoint ou recurso nao encontrado' };
    }
    if (/429|too many requests|retry-after/.test(combinedText)) {
        return { code: 'rate_limit', label: 'Limite de requisicoes excedido' };
    }
    if (/500|503|504|timeout|timed out|deadline/.test(combinedText)) {
        return { code: 'availability', label: 'Indisponibilidade ou timeout' };
    }
    if (/jwt|token|signature|expired|expirado|nonce|c_hash|s_hash|at_hash|private_key_jwt/.test(combinedText)) {
        return { code: 'jwt', label: 'Validacao criptografica ou JWT' };
    }
    if (/400|422|bad request|unprocessable/.test(combinedText)) {
        return { code: 'payload', label: 'Payload ou contrato invalido' };
    }
    return { code: 'generic', label: 'Falha funcional identificada no fluxo' };
}

function buildValidationChecklist(rootCause, responseContext) {
    const checklist = [];
    const pushItem = (label, value) => {
        checklist.push({ label, value: value || 'Nao identificado' });
    };

    pushItem('Metodo HTTP', responseContext.requestMethod);
    pushItem('Status HTTP', responseContext.statusCode);
    pushItem('Modulo da API', responseContext.endpointFamily || inferEndpointFamily(responseContext.protectedResourceUrl || responseContext.endpointUrl));
    pushItem('Endpoint exercitado', responseContext.protectedResourceUrl || responseContext.endpointUrl);

    if (responseContext.bodyHighlights?.length) {
        responseContext.bodyHighlights.slice(0, 4).forEach(item => pushItem(item.key, item.value));
    }

    if (rootCause.code === 'not_found') {
        pushItem('Validar rota/versionamento', 'Confirme se a rota e a versao da API existem para a marca e produto exercitados.');
    }
    if (rootCause.code === 'permission') {
        pushItem('Validar consentimento', 'Confirme permission, status AUTHORISED e vinculo correto entre consentimento e recurso.');
    }
    if (rootCause.code === 'auth' || rootCause.code === 'jwt') {
        pushItem('Validar autenticacao', 'Confira private_key_jwt, assinatura, exp, aud, iss e claims do token.');
    }
    if (rootCause.code === 'payload') {
        pushItem('Validar contrato', 'Confira schema do request/response e campos obrigatorios do endpoint.');
    }
    if (rootCause.code === 'interrupted_suite') {
        pushItem('Triagem operacional', 'Confirmar se o teste foi interrompido manualmente ou por automacao da suite antes da falha funcional.');
    }

    return checklist;
}

function buildOfficialRecommendations(rootCause, responseContext) {
    const recommendations = [];

    const addRecommendation = (title, detail, sourceLabel, sourceUrl) => {
        recommendations.push({ title, detail, sourceLabel, sourceUrl });
    };

    if (rootCause.code === 'not_found') {
        addRecommendation(
            'Validar retorno 404',
            'O material do Open Finance usa 404 quando o recurso solicitado nao existe ou nao foi implementado. Em APIs de dados, isso tambem pode indicar endpoint nao ofertado pela instituicao.',
            'Open Banking Brasil - Codigos HTTP',
            'https://openbanking-brasil.github.io/areadesenvolvedor/versions/v1.0.0-rc6.3/'
        );
    }

    if (rootCause.code === 'auth') {
        addRecommendation(
            'Validar autenticacao e token',
            'Para 401, confira se o header Authorization foi enviado corretamente e se o token nao esta ausente, invalido ou expirado.',
            'Open Banking Brasil - Codigos HTTP',
            'https://openbanking-brasil.github.io/areadesenvolvedor/versions/v1.0.0-rc6.3/'
        );
        addRecommendation(
            'Validar claims e assinatura do ID Token',
            'Na validacao OIDC, confira iss, aud, client_id, assinatura e demais regras do ID Token retornado pelo token endpoint.',
            'OpenID Connect Core',
            'https://openid.net/specs/openid-connect-core-1_0.html'
        );
    }

    if (rootCause.code === 'permission') {
        addRecommendation(
            'Validar escopo e politica de acesso',
            'Para 403, o material do Open Finance indica escopo incorreto ou violacao de politica de seguranca.',
            'Open Banking Brasil - Codigos HTTP',
            'https://openbanking-brasil.github.io/areadesenvolvedor/versions/v1.0.0-rc6.3/'
        );
        addRecommendation(
            'Confirmar permission da API Resources',
            'Na API /resources, a permission RESOURCES_READ deve ser solicitada no consentimento e o consentimento precisa estar AUTHORISED.',
            'Open Finance Brasil - API Resources',
            'https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/277381214'
        );
    }

    if (rootCause.code === 'availability') {
        addRecommendation(
            'Validar indisponibilidade transitória',
            'Para 500, 503 e 504, o padrao trata o caso como falha do servico, indisponibilidade momentanea ou timeout.',
            'Open Banking Brasil - Codigos HTTP',
            'https://openbanking-brasil.github.io/areadesenvolvedor/versions/v1.0.0-rc6.3/'
        );
    }

    if (rootCause.code === 'rate_limit') {
        addRecommendation(
            'Respeitar Retry-After',
            'Para 429, o Open Finance espera cabecalho Retry-After informando quanto tempo o consumidor deve aguardar antes de tentar novamente.',
            'Open Banking Brasil - Codigos HTTP',
            'https://openbanking-brasil.github.io/areadesenvolvedor/versions/v1.0.0-rc6.3/'
        );
    }

    if (rootCause.code === 'interrupted_suite') {
        addRecommendation(
            'Validar motivo da interrupcao na suite',
            'Esse tipo de log normalmente indica interrupcao operacional ou parada manual na suite, nao erro funcional do endpoint. Verifique a causa da parada antes de analisar contrato da API.',
            'FVP / Operacao de Suite',
            'https://web.fvp.directory.openbankingbrasil.org.br'
        );
    }

    if (rootCause.code === 'jwt' || responseContext.body) {
        addRecommendation(
            'Validar private_key_jwt e PAR',
            'No perfil de seguranca do Open Finance Brasil, o authorization server deve usar private_key_jwt e exigir PAR no fluxo FAPI.',
            'Open Finance Brasil FAPI Security Profile',
            'https://openfinancebrasil.atlassian.net/wiki/spaces/DraftOF/pages/76283925/EN%2BOpen%2BFinance%2BBrasil%2BFinancial-grade%2BAPI%2BSecurity%2BProfile%2B1.0%2BImplementers%2BDraft%2B3'
        );
        addRecommendation(
            'Validar nonce, c_hash, at_hash e s_hash quando aplicavel',
            'OIDC e FAPI exigem validacao de claims e hashes do ID Token no hybrid flow, incluindo nonce, c_hash e s_hash; at_hash deve ser validado quando o access token vier junto.',
            'OpenID Connect Core / FAPI Advanced',
            'https://openid.net/specs/openid-connect-core-1_0.html'
        );
    }

    if (/resources/i.test(`${responseContext.source} ${responseContext.message} ${responseContext.endpointUrl}`)) {
        addRecommendation(
            'Conferir regras especificas da API Resources',
            'A API Resources so deve ser usada com consentimento AUTHORISED, com token vinculado ao consentId, permission RESOURCES_READ e status do recurso coerente com a disponibilidade da instituicao.',
            'Open Finance Brasil - API Resources',
            'https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/277381214'
        );
    }

    if (!recommendations.length) {
        addRecommendation(
            'Validar codigo HTTP e contrato da API',
            'Use o codigo HTTP retornado como criterio principal de triagem e confirme se o comportamento do endpoint segue o padrao funcional do Open Finance.',
            'Open Banking Brasil - Codigos HTTP',
            'https://openbanking-brasil.github.io/areadesenvolvedor/versions/v1.0.0-rc6.3/'
        );
    }

    return recommendations;
}

function formatDetailPreview(details, maxItems = 4) {
    if (!Array.isArray(details) || details.length === 0) return '';
    return details
        .filter(detail => detail && detail.key && detail.value)
        .sort((left, right) => {
            const leftPriority = /body_json|response_body|access_token|id_token/i.test(left.key) ? 0 : 1;
            const rightPriority = /body_json|response_body|access_token|id_token/i.test(right.key) ? 0 : 1;
            return leftPriority - rightPriority;
        })
        .slice(0, maxItems)
        .map(detail => `${detail.key}: ${detail.value}`)
        .join('\n');
}

function extractErrorContext(htmlString) {
    const { firstErrorItem, responseItem } = findScopedErrorData(htmlString);
    const sections = [];

    if (responseItem) {
        sections.push([
            `Response anterior: ${responseItem.source || 'Bloco sem origem'} - ${responseItem.message || 'Sem mensagem'}`,
            formatDetailPreview(responseItem.details.filter(detail => /(?:response|body|access_token|id_token)/i.test(detail.key)), 3)
        ].filter(Boolean).join('\n'));
    }

    if (firstErrorItem) {
        sections.push([
            `Primeiro erro: ${firstErrorItem.source || 'Bloco sem origem'} - ${firstErrorItem.message || 'Sem mensagem'}`,
            formatDetailPreview(firstErrorItem.details, 3)
        ].filter(Boolean).join('\n'));
    }

    if (sections.length > 0) {
        return sections.join('\n\n').trim();
    }

    const plain = stripHtmlTags(htmlString);
    const patterns = [
        /(?:error|exception|failed|fatal|timeout|invalid|unauthorized|forbidden|bad request|http\s*[45]\d\d|status\s*[:=]\s*[45]\d\d)/gi,
        /(?:jwt|token|signature|expired|expirado)/gi
    ];

    for (const pattern of patterns) {
        const match = pattern.exec(plain);
        if (match && match.index !== undefined) {
            const start = Math.max(0, match.index - 140);
            const end = Math.min(plain.length, match.index + 260);
            return plain.slice(start, end).replace(/\s+/g, ' ').trim();
        }
    }

    return plain.slice(0, 260).replace(/\s+/g, ' ').trim();
}

function extractJwtTokens(sourceString) {
    const text = stripHtmlTags(sourceString);
    const regex = /\b([A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,})\b/g;
    const matches = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
        matches.push(match[1]);
    }

    return [...new Set(matches)];
}

function decodeBase64Url(value) {
    try {
        const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
        const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
        const decoded = decodeURIComponent(
            atob(padded)
                .split('')
                .map(char => `%${(`00${char.charCodeAt(0).toString(16)}`).slice(-2)}`)
                .join('')
        );
        return JSON.parse(decoded);
    } catch (_) {
        return null;
    }
}

function decodeJwtToken(token) {
    const parts = token.split('.');
    if (parts.length < 2) return null;

    return {
        header: decodeBase64Url(parts[0]),
        payload: decodeBase64Url(parts[1])
    };
}

function inferLikelyCause(htmlString, fallbackSummary, meta) {
    const text = `${stripHtmlTags(htmlString)} ${fallbackSummary || ''}`.toLowerCase();

    if (/jwt|token|signature|expired|expirado|invalid/i.test(text)) {
        return 'Possível erro de autenticação, token inválido ou JWT expirado.';
    }
    if (/401|403|unauthorized|forbidden/i.test(text)) {
        return 'Falha de autorização ou credencial inválida retornada pelo fluxo.';
    }
    if (/timeout|timed out|deadline/i.test(text)) {
        return 'Timeout ou indisponibilidade do serviço durante a execução.';
    }
    if (/network|connection|dns|ssl|certificate/i.test(text)) {
        return 'Problema de conectividade ou certificado impedindo a chamada.';
    }
    if (/http\s*[45]\d\d/i.test(text)) {
        return 'Resposta HTTP com falha identificada pelo endpoint.';
    }
    if (!meta?.asId || meta.asId === 'Não encontrado') {
        return 'O cabeçalho do log não foi identificado corretamente.';
    }
    return 'Erro reportado no log e contexto extraído do fluxo.';
}

function buildErrorAnalysis(fileName, htmlString, meta, resultados) {
    const scopedData = findScopedErrorData(htmlString);
    const scenarioMetadata = inferScenarioMetadata(fileName, meta?.testName || '');
    const fallbackSummary = (resultados || []).find(item => item.summary && !item.sucesso && !item.isInterrupted)?.summary || '';
    const firstTechnicalError = cleanBulletSummary(scopedData.firstErrorItem?.message || fallbackSummary);
    const failureSummary = isGenericFailureSummary(fallbackSummary)
        ? firstTechnicalError
        : cleanBulletSummary(fallbackSummary || scopedData.firstErrorItem?.message || '');
    const scopedRawContent = [
        scopedData.responseItem?.rawHtml || '',
        scopedData.firstErrorItem?.rawHtml || ''
    ].join('\n');
    const fallbackRequestItem = findLatestOperationalItem(scopedData.items, hasRequestData);
    const fallbackResponseItem = findLatestOperationalItem(scopedData.items, hasResponseData);
    const responseContext = getResponseContext(
        scopedData.responseItem || fallbackResponseItem,
        scopedData.requestItem || fallbackRequestItem
    );
    const rootCause = classifyRootCause(failureSummary, firstTechnicalError, responseContext, scopedData);
    const context = extractErrorContext(htmlString);
    const jwtTokens = extractJwtTokens(scopedRawContent || htmlString);
    const decodedJwt = jwtTokens.map(token => ({ token, decoded: decodeJwtToken(token) })).filter(item => item.decoded);
    const likelyCauseSource = [
        scopedData.responseItem?.text || '',
        scopedData.firstErrorItem?.text || '',
        firstTechnicalError || ''
    ].join(' ');

    return {
        id: `analysis-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        fileName,
        summary: failureSummary,
        firstTechnicalError,
        errorSource: scopedData.firstErrorItem?.source || '',
        responseSource: responseContext.source,
        responseMessage: responseContext.message,
        responseStatus: responseContext.statusCode,
        responseBody: responseContext.body,
        responseHeaders: responseContext.headers,
        endpointUrl: responseContext.endpointUrl,
        requestMethod: responseContext.requestMethod,
        requestBody: responseContext.requestBody,
        requestHeaders: responseContext.requestHeaders,
        protectedResourceUrl: responseContext.protectedResourceUrl,
        requestId: responseContext.requestId,
        interactionId: responseContext.interactionId,
        endpointFamily: responseContext.endpointFamily || scenarioMetadata.apiFamily,
        scenarioLabel: scenarioMetadata.scenarioLabel,
        segment: scenarioMetadata.segment,
        testName: meta?.testName || '',
        testId: meta?.testId || '',
        bodyHighlights: responseContext.bodyHighlights,
        errorDetailHighlights: buildErrorDetailHighlights(scopedData.firstErrorItem?.details || []),
        rootCause,
        validationChecklist: buildValidationChecklist(rootCause, responseContext),
        officialRecommendations: buildOfficialRecommendations(rootCause, responseContext),
        likelyCause: inferLikelyCause(likelyCauseSource || htmlString, firstTechnicalError, meta),
        context,
        jwtTokens,
        decodedJwt,
        createdAt: new Date().toLocaleString('pt-BR')
    };
}

function renderErrorAnalysisPanel() {
    const container = document.getElementById('errorAnalysisContent');
    if (!container) return;

    const analyses = Array.isArray(window.errorAnalyses) ? window.errorAnalyses : [];
    if (!analyses.length) {
        container.innerHTML = `<div class="empty-state"><p>Selecione um relatório para abrir a análise de erro.</p></div>`;
        return;
    }

    const activeAnalysis = analyses.find(item => item.id === currentErrorAnalysisId) || analyses[analyses.length - 1];
    currentErrorAnalysisId = activeAnalysis.id;

    const listHtml = analyses.map(item => `
        <button type="button" class="analysis-list-item ${item.id === activeAnalysis.id ? 'active' : ''}" onclick="window.showErrorAnalysis('${item.id}')">
            <strong>${escapeHtml(item.fileName)}</strong>
            <span>${escapeHtml(truncateText(item.likelyCause, 70))}</span>
        </button>
    `).join('');

    const jwtHtml = activeAnalysis.jwtTokens.length > 0
        ? activeAnalysis.decodedJwt.map(item => `
            <div class="analysis-jwt-card">
                <h4>JWT decodificado</h4>
                <div class="analysis-jwt-meta">
                    <span>Header: ${escapeHtml(JSON.stringify(item.decoded.header || {}))}</span>
                    <span>Payload: ${escapeHtml(JSON.stringify(item.decoded.payload || {}))}</span>
                </div>
                <div class="analysis-jwt-token">${escapeHtml(item.token)}</div>
                <a class="analysis-jwt-link" href="https://jwt.io/#debugger-io?token=${encodeURIComponent(item.token)}" target="_blank" rel="noreferrer">
                    ${lucideIcon('lock-open', 16)} Abrir no jwt.io
                </a>
            </div>
        `).join('')
        : '<p>Nenhum JWT detectado no log analisado.</p>';

    container.innerHTML = `
        <div class="analysis-shell">
            <div class="analysis-list">${listHtml}</div>
            <div class="analysis-panel">
                <div class="analysis-pill">${lucideIcon('lightbulb', 16)} ${escapeHtml(activeAnalysis.likelyCause)}</div>
                <h3>${escapeHtml(activeAnalysis.fileName)}</h3>
                <p><strong>Resumo do erro:</strong> ${escapeHtml(activeAnalysis.summary || 'Nenhum resumo adicional encontrado no log.')}</p>
                <p><strong>Primeiro erro tÃ©cnico:</strong> ${escapeHtml(activeAnalysis.firstTechnicalError || activeAnalysis.summary || 'Nenhum erro tÃ©cnico adicional encontrado no log.')}</p>
                <p><strong>Causa provável:</strong> ${escapeHtml(activeAnalysis.likelyCause)}</p>
                <p><strong>Contexto do log:</strong></p>
                <div class="analysis-snippet">${escapeHtml(activeAnalysis.context || 'Nenhum contexto relevante foi extraído do log.')}</div>
                <div style="margin-top: 14px;">
                    <strong>JWTs detectados</strong>
                    ${jwtHtml}
                </div>
            </div>
        </div>
    `;
}

function renderErrorAnalysisPanel() {
    const container = document.getElementById('errorAnalysisContent');
    if (!container) return;

    const analyses = Array.isArray(window.errorAnalyses) ? window.errorAnalyses : [];
    if (!analyses.length) {
        container.innerHTML = `<div class="empty-state"><p>Selecione um relatorio para abrir a analise de erro.</p></div>`;
        return;
    }

    const activeAnalysis = analyses.find(item => item.id === currentErrorAnalysisId) || analyses[analyses.length - 1];
    currentErrorAnalysisId = activeAnalysis.id;

    const listHtml = analyses.map(item => `
        <button type="button" class="analysis-list-item ${item.id === activeAnalysis.id ? 'active' : ''}" onclick="window.showErrorAnalysis('${item.id}')">
            <strong>${escapeHtml(item.fileName)}</strong>
            <span>${escapeHtml(truncateText(item.likelyCause, 70))}</span>
        </button>
    `).join('');

    const jwtHtml = activeAnalysis.jwtTokens.length > 0
        ? activeAnalysis.decodedJwt.map(item => `
            <div class="analysis-jwt-card">
                <h4>JWT decodificado</h4>
                <div class="analysis-jwt-meta">
                    <span>Header: ${escapeHtml(JSON.stringify(item.decoded.header || {}))}</span>
                    <span>Payload: ${escapeHtml(JSON.stringify(item.decoded.payload || {}))}</span>
                </div>
                <div class="analysis-jwt-token">${escapeHtml(item.token)}</div>
                <a class="analysis-jwt-link" href="https://jwt.io/#debugger-io?token=${encodeURIComponent(item.token)}" target="_blank" rel="noreferrer">
                    Abrir no jwt.io
                </a>
            </div>
        `).join('')
        : '<p>Nenhum JWT detectado no log analisado.</p>';

    const highlightsHtml = (activeAnalysis.bodyHighlights || []).length
        ? `
            <div class="analysis-detail-card">
                <h4>Campos relevantes do body</h4>
                <div class="analysis-kv-list">
                    ${(activeAnalysis.bodyHighlights || []).map(item => `
                        <div class="analysis-kv-row">
                            <span>${escapeHtml(item.key || '')}</span>
                            <strong>${escapeHtml(item.value || '')}</strong>
                        </div>
                    `).join('')}
                </div>
            </div>
        `
        : '';

    const technicalDetailsHtml = (activeAnalysis.errorDetailHighlights || []).length
        ? `
            <div class="analysis-detail-card">
                <h4>Detalhes objetivos do erro</h4>
                <div class="analysis-kv-list">
                    ${(activeAnalysis.errorDetailHighlights || []).map(item => `
                        <div class="analysis-kv-row">
                            <span>${escapeHtml(item.key || '')}</span>
                            <strong>${escapeHtml(item.value || '')}</strong>
                        </div>
                    `).join('')}
                </div>
            </div>
        `
        : '';

    const checklistHtml = (activeAnalysis.validationChecklist || []).length
        ? `
            <div class="analysis-detail-card">
                <h4>Checklist objetivo de validacao</h4>
                <div class="analysis-kv-list">
                    ${(activeAnalysis.validationChecklist || []).map(item => `
                        <div class="analysis-kv-row">
                            <span>${escapeHtml(item.label || '')}</span>
                            <strong>${escapeHtml(item.value || '')}</strong>
                        </div>
                    `).join('')}
                </div>
            </div>
        `
        : '';

    const responseHtml = `
        <div class="analysis-detail-grid">
            <div class="analysis-detail-card">
                <h4>Erro principal</h4>
                <p><strong>Resumo:</strong> ${escapeHtml(activeAnalysis.summary || 'Nao encontrado')}</p>
                <p><strong>Erro tecnico:</strong> ${escapeHtml(activeAnalysis.firstTechnicalError || 'Nao encontrado')}</p>
                <p><strong>Origem:</strong> ${escapeHtml(activeAnalysis.errorSource || 'Nao encontrada')}</p>
                <p><strong>Cenario:</strong> ${escapeHtml(activeAnalysis.scenarioLabel || 'Nao identificado')}</p>
                <p><strong>Segmento:</strong> ${escapeHtml(activeAnalysis.segment || 'Nao identificado')}</p>
                <p><strong>Modulo:</strong> ${escapeHtml(activeAnalysis.testName || 'Nao identificado')}</p>
                <p><strong>Test ID:</strong> ${escapeHtml(activeAnalysis.testId || 'Nao identificado')}</p>
            </div>
            <div class="analysis-detail-card">
                <h4>Response relacionado</h4>
                <p><strong>Origem:</strong> ${escapeHtml(activeAnalysis.responseSource || 'Nao encontrada')}</p>
                <p><strong>Mensagem:</strong> ${escapeHtml(activeAnalysis.responseMessage || 'Nao encontrada')}</p>
                <p><strong>Status HTTP:</strong> ${escapeHtml(activeAnalysis.responseStatus || 'Nao encontrado')}</p>
                <p><strong>Modulo da API:</strong> ${escapeHtml(activeAnalysis.endpointFamily || 'Nao identificada')}</p>
                <p><strong>Endpoint:</strong> ${escapeHtml(activeAnalysis.protectedResourceUrl || activeAnalysis.endpointUrl || 'Nao identificado')}</p>
            </div>
            ${highlightsHtml}
            ${technicalDetailsHtml}
            ${checklistHtml}
        </div>
        <div class="analysis-snippet" style="margin-top: 12px;">${escapeHtml(activeAnalysis.responseBody || 'Nenhum body relacionado foi identificado antes do primeiro erro.')}</div>
    `;

    const recommendationHtml = (activeAnalysis.officialRecommendations || []).map(item => `
        <div class="analysis-recommendation-card">
            <h4>${escapeHtml(item.title || 'Recomendacao oficial')}</h4>
            <p>${escapeHtml(item.detail || '')}</p>
            <a class="analysis-source-link" href="${escapeHtml(item.sourceUrl || '#')}" target="_blank" rel="noreferrer">${escapeHtml(item.sourceLabel || 'Fonte oficial')}</a>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="analysis-shell">
            <div class="analysis-list">${listHtml}</div>
            <div class="analysis-panel">
                <div class="analysis-pill">${escapeHtml(activeAnalysis.rootCause?.label || activeAnalysis.likelyCause)}</div>
                <h3>${escapeHtml(activeAnalysis.fileName)}</h3>
                <p><strong>Causa provavel:</strong> ${escapeHtml(activeAnalysis.likelyCause)}</p>
                ${responseHtml}
                <p><strong>Contexto do log:</strong></p>
                <div class="analysis-snippet">${escapeHtml(activeAnalysis.context || 'Nenhum contexto relevante foi extraido do log.')}</div>
                <div style="margin-top: 14px;">
                    <strong>Recomendacoes oficiais para validacao</strong>
                    <div class="analysis-recommendation-list">${recommendationHtml}</div>
                </div>
                <div style="margin-top: 14px;">
                    <strong>JWTs detectados</strong>
                    ${jwtHtml}
                </div>
            </div>
        </div>
    `;
}

// -------------------------------------------------------------
// MOTOR PRINCIPAL E PROCESSAMENTO DE ARQUIVOS
// -------------------------------------------------------------
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');

if (uploadBtn && fileInput && dropZone) {
    uploadBtn.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('click', (e) => { if(e.target !== uploadBtn) fileInput.click(); });

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => { dropZone.addEventListener(eventName, preventDefaults, false); });
    function preventDefaults(e) { e.preventDefault(); e.stopPropagation(); }

    ['dragenter', 'dragover'].forEach(eventName => { dropZone.addEventListener(eventName, () => dropZone.classList.add('drag-active'), false); });
    ['dragleave', 'drop'].forEach(eventName => { dropZone.addEventListener(eventName, () => dropZone.classList.remove('drag-active'), false); });

    dropZone.addEventListener('drop', (e) => { const dt = e.dataTransfer; if (dt.files && dt.files.length > 0) processFiles(dt.files); });
    fileInput.addEventListener('change', function() { if(this.files && this.files.length > 0) processFiles(this.files); });
}

async function processFiles(files) {
    const container = document.getElementById("resultsContainer");
    const emptyState = container.querySelector('.empty-state');
    if (emptyState) emptyState.remove();

    const loadingId = 'loading-' + Date.now();
    container.insertAdjacentHTML('afterbegin', `<div id="${loadingId}" class="loading-state">${lucideIcon('loader-circle', 18, 'spin')}<span>A extrair ${files.length} arquivo(s)...</span></div>`);
    const loadingEl = document.getElementById(loadingId);
    const loadingText = loadingEl?.querySelector('span');

    const updateLoading = (text) => { if (loadingText) loadingText.textContent = text; };

    // defensive: capture unhandled rejections while processing
    const onUnhandledRejection = (ev) => {
        console.error('Unhandled promise rejection during processing:', ev.reason);
        if (loadingText) loadingText.textContent = 'Erro interno durante a extração (ver console).';
    };
    window.addEventListener('unhandledrejection', onUnhandledRejection);

    let htmlFinal = "";
    const sameIspbAlerts = [];

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        try {
            updateLoading(`Processando ${i+1} de ${files.length}: ${file.name} ...`);
            console.log(`Processando arquivo: ${file.name}`);
            const jsZip = new JSZip();
            const zip = await jsZip.loadAsync(file);
            const fileNames = Object.keys(zip.files);
            
            const htmlFileName = fileNames.find(name => name.toLowerCase().endsWith('.html') && !name.includes('__MACOSX'));
            if (!htmlFileName) {
                console.warn(`Nenhum arquivo HTML encontrado dentro do ZIP: ${file.name}`);
                htmlFinal += `
                <div class="file-report report-failed">
                    <h3 class="file-header file-header-warning"><span class="file-title">${lucideIcon('triangle-alert', 20)} Arquivo sem HTML: ${file.name}</span></h3>
                    <p class="file-error-text">Nenhum arquivo HTML foi localizado dentro do pacote ZIP. Verifique se o export do FVP contém o arquivo HTML principal.</p>
                </div>`;
                continue;
            }

            const htmlContent = await zip.file(htmlFileName).async("string");
            
            const htmlBlob = new Blob([htmlContent], { type: 'text/html' });
            const htmlBlobUrl = URL.createObjectURL(htmlBlob);

            const { metadata, resultados } = analyzeFvpLogs(htmlContent);
            const evidencias = await checkNokEvidences(zip, fileNames, extractLogImages(htmlContent));
            let testPassed = resultados[0].sucesso === true;

            const blockResult = generateFileBlock(file.name, metadata, resultados, evidencias, htmlBlobUrl, testPassed);
            
            dashboardStats.all++;
            if (blockResult.isPassed) dashboardStats.passed++;
            else dashboardStats.failed++;

            htmlFinal += blockResult.html;
            if (blockResult.sameIspbAlert) sameIspbAlerts.push(blockResult.sameIspbAlert);

        } catch (error) {
            console.error(`Erro no arquivo ${file.name}:`, error);
            htmlFinal += `
            <div class="file-report report-failed">
                <h3 class="file-header file-header-error"><span class="file-title">${lucideIcon('circle-x', 20)} Falha ao processar o arquivo: ${file.name}</span></h3>
                <p class="file-error-text">
                    Erro técnico na extração do log. <br>
                    <strong>Detalhe:</strong> ${error && error.message ? error.message : String(error)}
                </p>
            </div>`;
        }
    }
    
    // cleanup
    window.removeEventListener('unhandledrejection', onUnhandledRejection);
    if (loadingEl) loadingEl.remove();
    container.insertAdjacentHTML('afterbegin', htmlFinal);
    updateScoreboard();
    if (sameIspbAlerts.length) showSameIspbAlert(sameIspbAlerts);
}

// -------------------------------------------------------------
// POP-UP: DEBTOR E CREDITOR NO MESMO BANCO (trava de mesmo ISPB)
// -------------------------------------------------------------
document.body.insertAdjacentHTML('beforeend', `
<div id="sameIspbModal" class="operational-modal test-mismatch-modal" role="alertdialog" aria-modal="true" aria-labelledby="sameIspbTitle" aria-hidden="true">
    <div class="operational-modal-card test-mismatch-card">
        <button type="button" class="operational-modal-close" data-same-ispb-close aria-label="Fechar">${lucideIcon('x', 20)}</button>
        <div class="test-mismatch-head">
            <span class="test-mismatch-icon">${lucideIcon('x', 20)}</span>
            <div>
                <h2 id="sameIspbTitle">Teste inválido: Debtor e Creditor no mesmo banco</h2>
                <p>A conta creditor configurada pertence à mesma instituição do AS-ID testado. Nesta jornada o dinheiro deve ir para uma conta do usuário em <b>outra</b> instituição. <b>Reexecute o teste</b> com uma conta creditor de outro banco.</p>
            </div>
        </div>
        <div id="sameIspbList"></div>
        <div class="test-mismatch-actions">
            <button type="button" class="btn-view-log" data-same-ispb-close>Entendi</button>
        </div>
    </div>
</div>`);

const sameIspbModal = document.getElementById('sameIspbModal');
const sameIspbList = document.getElementById('sameIspbList');

// Vários arquivos na mesma carga se acumulam no mesmo pop-up até ele ser fechado.
function showSameIspbAlert(alerts) {
    if (!sameIspbModal.classList.contains('active')) sameIspbList.innerHTML = '';
    sameIspbList.insertAdjacentHTML('beforeend', alerts.map(alert => `
        <div class="test-mismatch-item">
            <div class="test-mismatch-file">${escapeHtml(alert.fileName || alert.testName)}</div>
            <table class="sigc-compare-table">
                <tbody>
                    <tr><td>Módulo</td><td>${escapeHtml(alert.testName)}</td></tr>
                    <tr><td>Plano</td><td>${escapeHtml(alert.planLabel)}</td></tr>
                    <tr><td>AS-ID testado (debtor)</td><td>${escapeHtml(alert.bankName)}${alert.asId ? ` · ${escapeHtml(alert.asId)}` : ''}</td></tr>
                    <tr class="sigc-error"><td>ISPB da conta creditor</td><td>${escapeHtml(alert.creditorIspb)} (mesmo banco)</td></tr>
                </tbody>
            </table>
        </div>`).join(''));
    sameIspbModal.classList.add('active');
    sameIspbModal.setAttribute('aria-hidden', 'false');
    sameIspbModal.querySelector('.test-mismatch-actions button').focus();
}

function closeSameIspbAlert() {
    sameIspbModal.classList.remove('active');
    sameIspbModal.setAttribute('aria-hidden', 'true');
}

sameIspbModal.addEventListener('click', event => {
    if (event.target === sameIspbModal || event.target.closest('[data-same-ispb-close]')) closeSameIspbAlert();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sameIspbModal.classList.contains('active')) closeSameIspbAlert();
});

// -------------------------------------------------------------
// EXTRAÇÃO DE EVIDÊNCIAS E GERAÇÃO DE MINIATURAS
// -------------------------------------------------------------
function readJpegCreationDate(arrayBuffer) {
    try {
        const view = new DataView(arrayBuffer);
        if (view.getUint16(0, false) !== 0xFFD8) return null;
        let offset = 2;

        while (offset + 4 < view.byteLength) {
            const marker = view.getUint16(offset, false);
            const length = view.getUint16(offset + 2, false);
            if (marker === 0xFFE1 && length >= 10) {
                const exif = String.fromCharCode(...new Uint8Array(arrayBuffer, offset + 4, 6));
                if (exif !== 'Exif\u0000\u0000') return null;
                const tiff = offset + 10;
                const littleEndian = view.getUint16(tiff, false) === 0x4949;
                const get16 = pos => view.getUint16(pos, littleEndian);
                const get32 = pos => view.getUint32(pos, littleEndian);

                const readIfd = ifdOffset => {
                    const start = tiff + ifdOffset;
                    const entries = get16(start);
                    const values = {};
                    for (let i = 0; i < entries; i++) {
                        const entry = start + 2 + (i * 12);
                        const tag = get16(entry);
                        const count = get32(entry + 4);
                        if (tag === 0x8769) values.exifIfd = get32(entry + 8);
                        if ((tag === 0x0132 || tag === 0x9003 || tag === 0x9004) && count > 0) {
                            const valueOffset = count <= 4 ? entry + 8 : tiff + get32(entry + 8);
                            values[tag] = new TextDecoder().decode(
                                new Uint8Array(arrayBuffer, valueOffset, Math.min(count, 32))
                            ).replace(/\0/g, '').trim();
                        }
                    }
                    return values;
                };

                const base = readIfd(get32(tiff + 4));
                const exifValues = base.exifIfd ? readIfd(base.exifIfd) : {};
                const raw = exifValues[0x9003] || exifValues[0x9004] || base[0x0132];
                if (!raw) return null;
                const match = raw.match(/(\d{4}):(\d{2}):(\d{2})\s+(\d{2}):(\d{2}):(\d{2})/);
                if (!match) return null;
                const [, year, month, day, hour, minute, second] = match;
                return new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}-03:00`);
            }
            if (!length || length < 2) break;
            offset += 2 + length;
        }
    } catch (_) {}
    return null;
}

function formatBrasiliaDate(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return 'Não identificado';
    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        dateStyle: 'short',
        timeStyle: 'medium'
    }).format(date);
}

function formatTimeDifference(milliseconds) {
    if (!Number.isFinite(milliseconds)) return 'Não calculada';
    const prefix = milliseconds < 0 ? '-' : '';
    let seconds = Math.round(Math.abs(milliseconds) / 1000);
    const days = Math.floor(seconds / 86400);
    seconds %= 86400;
    const hours = Math.floor(seconds / 3600);
    seconds %= 3600;
    const minutes = Math.floor(seconds / 60);
    const parts = [];
    if (days) parts.push(`${days}d`);
    if (hours || days) parts.push(`${hours}h`);
    parts.push(`${minutes}min`);
    return `${prefix}${parts.join(' ')}`;
}

// Imagens anexadas dentro do próprio log: entradas "_image-api" com o arquivo embutido em base64.
function extractLogImages(htmlString) {
    const images = [];
    const seen = new Set();
    for (const item of extractLogItems(htmlString)) {
        if (item.source !== '_image-api') continue;
        const url = item.rawHtml.match(/<img[^>]*\ssrc=["'](data:image\/(?:png|jpe?g|gif|webp);base64,[A-Za-z0-9+\/=\s]+)["']/i)?.[1];
        if (!url) continue;
        images.push({
            url,
            legenda: item.message,
            horario: item.rawHtml.match(/<td class=["']col-1["']>\s*<span>([^<]*)<\/span>/i)?.[1].trim() || '',
            logAnchor: item.rawHtml.match(/\sid=["']([^"']+)["']/i)?.[1] || '',
            nome: item.message || `Imagem ${images.length + 1} (sem legenda)`,
            repetida: seen.has(url)
        });
        seen.add(url);
    }
    return images;
}

async function checkNokEvidences(zip, filePaths, imagensDoLog = []) {
    const imagensExtraidas = [];
    let indicioDeNok = false; 
    
    for (let path of filePaths) {
        if (path.includes('__MACOSX') || path.endsWith('/')) continue;
        const pathLower = path.toLowerCase();
        
        if (pathLower.match(/\.(jpg|jpeg|png|pdf)$/)) {
            const fileName = path.split('/').pop();
            const zipEntry = zip.file(path);
            const blob = await zipEntry.async("blob");
            const objectUrl = URL.createObjectURL(blob);
            
            imagensExtraidas.push({
                nome: fileName,
                url: objectUrl,
                isPdf: pathLower.endsWith('.pdf')
            });
        }
    }

    const normalize = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    let temSaldo = false, temVersaoApp = false, temErro = false;
    const imagensRelevantes = [];

    imagensExtraidas.forEach(imgObj => {
        const imgLimpa = normalize(imgObj.nome);
        let ehRelevante = false;
        
        if (imgLimpa.includes('evidencia')) { indicioDeNok = true; ehRelevante = true; }
        if (imgLimpa.includes('saldo')) { temSaldo = true; ehRelevante = true; }
        if (imgLimpa.includes('versao') || imgLimpa.includes('app')) { temVersaoApp = true; ehRelevante = true; }
        if (imgLimpa.includes('erro')) { temErro = true; ehRelevante = true; }
        
        if (ehRelevante) imagensRelevantes.push(imgObj);
    });

    if (imagensRelevantes.length > 0) indicioDeNok = true;

    // Legendas das imagens do log também preenchem o checklist.
    // Imagem que não se encaixa em nenhum item (sem legenda ou legenda livre) precisa de conferência visual.
    let imagensNaoIdentificadas = 0;
    imagensDoLog.forEach(image => {
        const legenda = normalize(image.legenda);
        const saldo = /saldo/.test(legenda);
        const versao = /versao|version/.test(legenda);
        const erro = /\berro|\berror/.test(legenda);
        temSaldo = temSaldo || saldo;
        temVersaoApp = temVersaoApp || versao;
        temErro = temErro || erro;
        if (!saldo && !versao && !erro) imagensNaoIdentificadas++;
    });

    return {
        mostrarPainel: indicioDeNok || imagensDoLog.length > 0,
        imagensDoLog,
        imagensNaoIdentificadas,
        imagens: imagensRelevantes.length > 0 ? imagensRelevantes : imagensExtraidas,
        checklist: { saldo: temSaldo, versaoApp: temVersaoApp, erro: temErro }
    };
}

// -------------------------------------------------------------
// EXTRATOR DE METADADOS
// -------------------------------------------------------------
function decodeHtmlEntities(value) {
    return value
        .replace(/&quot;/gi, '"')
        .replace(/&amp;/gi, '&')
        .replace(/&#39;|&apos;/gi, "'");
}

function hasMeaningfulBrazilCnpj(htmlString) {
    const ignoredPattern = /AddProductTypeToPhase2Config[\s\S]{0,160}?brazilCnpj is empty,\s*setting product type to Personal/i;
    const cleanedHtml = htmlString.replace(ignoredPattern, '');
    return /brazilCNPJ/i.test(cleanedHtml);
}

function hasMeaningfulBusinessEntity(htmlString) {
    return /(?:"|&quot;)businessEntity(?:"|&quot;)\s*:\s*\{/i.test(htmlString);
}

function onlyDigits(value) {
    return String(value || '').replace(/\D/g, '');
}

function hasCnpjLikeValue(value) {
    return onlyDigits(value).length === 14;
}

function normalizeSegmentText(value) {
    return String(value || '')
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, '');
}

function detectTestSegment(fileName, alias) {
    const source = normalizeSegmentText(`${alias || ''} ${fileName || ''}`);
    const compactSource = source.replace(/[^a-z0-9]/g, '');

    const hasPfEvidence =
        /(?:^|[^a-z0-9])pf(?:$|[^a-z0-9])/.test(source) ||
        /\bpessoa\s*fisica\b/.test(source) ||
        /\bpersonal\b/.test(source) ||
        /\bindividual\b/.test(source) ||
        compactSource.includes('naturalperson');

    const hasPjEvidence =
        /(?:^|[^a-z0-9])pj(?:$|[^a-z0-9])/.test(source) ||
        /\bpessoa\s*juridica\b/.test(source) ||
        /\bbusiness\b/.test(source) ||
        /\bcorporate\b/.test(source) ||
        /\bempresa(s|rial)?\b/.test(source) ||
        compactSource.includes('legalperson');

    return {
        isPF: hasPfEvidence && !hasPjEvidence,
        isPJ: hasPjEvidence && !hasPfEvidence,
        hasConflict: hasPfEvidence && hasPjEvidence
    };
}

function isPfStructuralFailureSummary(summary) {
    const text = normalizeSegmentText(summary);
    if (!text) return false;

    const mentionsOnlyPjFields = /(business\s*entity|businessentity|brazil\s*cnpj|brazilcnpj|brazil_cnpj|cnpj)/i.test(text);
    const indicatesMissingData = /(missing|not\s*found|absent|ausente|ausencia|falt(a|ando|ante)|nao\s*encontrad)/i.test(text);
    const hasOtherKnownFailure = /(interrupted|exception|timeout|erro\s*interno|failed\s*to|invalid\s*status|http\s*[45]\d\d|saldo|versao|evidencia)/i.test(text);

    return mentionsOnlyPjFields && indicatesMissingData && !hasOtherKnownFailure;
}

function hasOnlyPfStructuralFailures(resultados) {
    const failures = (resultados || []).filter(result => !result.sucesso);
    return failures.length > 0 && failures.every(result => isPfStructuralFailureSummary(result.summary || ''));
}

function extractAuthServerCandidates(htmlString) {
    const decodedHtml = decodeHtmlEntities(htmlString);
    const authServerRegex = /"CustomerFriendlyName"\s*:\s*"([^"]+)"[\s\S]{0,1200}?"Issuer"\s*:\s*"([^"]+)"[\s\S]{0,600}?"OpenIDDiscoveryDocument"\s*:\s*"([^"]+)"[\s\S]{0,600}?"AuthorisationServerId"\s*:\s*"([0-9a-f-]{36})"/gi;
    const candidates = [];
    let match;

    while ((match = authServerRegex.exec(decodedHtml)) !== null) {
        const [, name, issuer, discoveryUrl, asId] = match;
        candidates.push({
            name: name.trim(),
            issuer: issuer.trim(),
            discoveryUrl: discoveryUrl.trim(),
            asId: asId.trim().toLowerCase()
        });
    }

    return candidates;
}

function inferAuthServerFromLog(htmlString, alias) {
    const decodedHtml = decodeHtmlEntities(htmlString);
    const candidates = extractAuthServerCandidates(decodedHtml);

    if (candidates.length === 0) return null;

    const observedUrls = decodedHtml.match(/https?:\/\/[^\s"'<>]+/gi) || [];
    const uniqueUrls = [...new Set(observedUrls)];
    
    // Tratamento de alias para peso forte na pontuação
    const safeAlias = alias ? alias.toLowerCase().replace(/[^a-z0-9]/gi, '') : "";

    const scoreCandidate = (candidate) => {
        let score = 0;
        const issuer = candidate.issuer.replace(/\/+$/, '');
        const discoveryUrl = candidate.discoveryUrl.replace(/\/+$/, '');
        
        // Bonus brutal se o nome do banco bater com a intenção do Alias da execução
        const candNameNorm = candidate.name.toLowerCase().replace(/[^a-z0-9]/gi, '');
        if (safeAlias && candNameNorm && (safeAlias.includes(candNameNorm) || candNameNorm.includes(safeAlias) || safeAlias.startsWith(candNameNorm.substring(0,5)))) {
            score += 100;
        }

        uniqueUrls.forEach(url => {
            const normalizedUrl = url.replace(/\/+$/, '');

            if (normalizedUrl === issuer) score += 12;
            if (normalizedUrl === discoveryUrl) score += 12;
            if (normalizedUrl.startsWith(`${issuer}/`)) score += 8;
            if (normalizedUrl.startsWith(`${discoveryUrl}/`)) score += 8;
        });

        try {
            const issuerUrl = new URL(issuer);
            const pathSegments = issuerUrl.pathname.split('/').filter(Boolean);
            const slug = pathSegments[0] === 'orgs' ? pathSegments[1] : pathSegments[0];

            if (slug) {
                uniqueUrls.forEach(url => {
                    try {
                        const currentUrl = new URL(url);
                        const currentPath = currentUrl.pathname;
                        const sameDomainFamily = currentUrl.hostname.endsWith('.xpi.com.br') && issuerUrl.hostname.endsWith('.xpi.com.br');

                        if (sameDomainFamily && (currentPath === `/${slug}` || currentPath.startsWith(`/${slug}/`))) {
                            score += 4;
                        }
                    } catch (_) {}
                });
            }
        } catch (_) {}

        return score;
    };

    const rankedCandidates = candidates
        .map(candidate => ({ ...candidate, score: scoreCandidate(candidate) }))
        .sort((a, b) => b.score - a.score);

    return rankedCandidates[0] && rankedCandidates[0].score > 0 ? rankedCandidates[0] : null;
}

// --- NOVA FUNÇÃO DE VALIDAÇÃO DEFINITIVA (AGORA COM SUPORTE A ARRAYS E ALIAS) ---
function extractDefinitiveAsId(htmlString, alias) {
    let validData = null;
    const safeAlias = alias ? alias.toLowerCase().replace(/[^a-z0-9]/g, '') : "";

    // ESTRATÉGIA 1: Tabela de Configuração do Teste (Máxima Prioridade)
    // Localiza a chave "server" que o motor do FVP carrega no momento exato do Play
    const serverConfigRegex = /<t[dh][^>]*>\s*server\s*<\/t[dh]>[\s\S]{0,800}?<pre[^>]*>([\s\S]*?)<\/pre>/i;
    const serverMatch = htmlString.match(serverConfigRegex);
    
    if (serverMatch) {
        let jsonContent = decodeHtmlEntities(serverMatch[1].replace(/<[^>]+>/g, '').trim());
        if (jsonContent.startsWith('"') && jsonContent.endsWith('"')) {
            try { jsonContent = JSON.parse(jsonContent); } catch (e) {}
        }
        try {
            const serverData = JSON.parse(jsonContent);
            if (serverData && serverData.AuthorisationServerId) {
                return {
                    brandName: serverData.CustomerFriendlyName || "Não encontrado",
                    asId: serverData.AuthorisationServerId.toLowerCase(),
                    issuer: serverData.Issuer || "Não encontrado",
                    discoveryUrl: serverData.OpenIDDiscoveryDocument || "Não encontrado",
                    source: "Test Configuration Block"
                };
            }
        } catch(e) {}
    }

    // ESTRATÉGIA 2: Bloco "Found auth server from participants endpoint"
    // FVP costuma responder um array contendo todas as marcas do conglomerado atreladas ao CNPJ
    const regex = /Found auth server from participants endpoint[\s\S]{0,800}?<pre[^>]*>([\s\S]*?)<\/pre>/gi;
    let match;
    
    while ((match = regex.exec(htmlString)) !== null) {
        let jsonContent = decodeHtmlEntities(match[1].replace(/<[^>]+>/g, '').trim());
        
        if (jsonContent.startsWith('"') && jsonContent.endsWith('"')) {
            try { jsonContent = JSON.parse(jsonContent); } catch (e) {}
        }

        try {
            let parsedData = JSON.parse(jsonContent);
            
            // Corrige o comportamento onde o motor devolve múltiplos servidores para conglomerados
            let servers = Array.isArray(parsedData) ? parsedData : [parsedData];
            let chosenServer = null;
            
            if (servers.length === 1) {
                chosenServer = servers[0];
            } else if (servers.length > 1) {
                // Filtra o array focando estritamente na marca do alias do teste (ex: isola o modal da xp)
                if (safeAlias) {
                    chosenServer = servers.find(s => {
                        const name = (s.CustomerFriendlyName || "").toLowerCase().replace(/[^a-z0-9]/g, '');
                        return name && (safeAlias.includes(name) || name.includes(safeAlias));
                    });
                }
                if (!chosenServer) chosenServer = servers[0];
            }

            if (chosenServer && chosenServer.AuthorisationServerId) {
                validData = {
                    brandName: chosenServer.CustomerFriendlyName || "Não encontrado",
                    asId: chosenServer.AuthorisationServerId.toLowerCase(),
                    issuer: chosenServer.Issuer || "Não encontrado",
                    discoveryUrl: chosenServer.OpenIDDiscoveryDocument || "Não encontrado",
                    source: "Participants Endpoint Match"
                };
            }
        } catch (e) {}
    }

    return validData;
}

function extractMetadata(htmlString) {
    const extractJson = (key) => {
        const regex = new RegExp(`(?:\"|&quot;)${key}(?:\"|&quot;)\\s*:\\s*(?:\"|&quot;)([^\"&]+)(?:\"|&quot;)`, 'i');
        const match = htmlString.match(regex);
        return match ? match[1].trim() : "Não encontrado";
    };

    const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const extractRowValue = (key) => {
        const safeKey = escapeRegex(key);
        const rowRegex = new RegExp(`<td[^>]*class=["']more-key["'][^>]*>\\s*${safeKey}\\s*<\\/td>[\\s\\S]*?<td[^>]*class=["']more-value["'][^>]*>[\\s\\S]*?<pre[^>]*class=["']more-text["'][^>]*>([\\s\\S]*?)<\\/pre>`, 'i');
        const match = htmlString.match(rowRegex);
        return match ? decodeHtmlEntities(match[1].trim()) : "Não encontrado";
    };

    const extractValue = (key) => {
        const rowValue = extractRowValue(key);
        if (rowValue !== "Não encontrado") return rowValue;
        return extractJson(key);
    };

    const extractRunMetadata = () => {
        const decodedHtml = decodeHtmlEntities(htmlString);
        const source = `${htmlString}\n${decodedHtml}`;
        const blockMatch = source.match(/["']?runMetadata["']?\s*:\s*\{([\s\S]{0,600}?)\}/i);
        const block = blockMatch ? blockMatch[1] : source;

        const findField = (key) => {
            const regex = new RegExp(`["']?${key}["']?\\s*:\\s*(?:"([^"]*)"|'([^']*)'|([^,}\\s<]+))`, 'i');
            const match = block.match(regex);
            const value = match ? (match[1] || match[2] || match[3] || '').trim() : '';
            return value ? decodeHtmlEntities(value) : "Não encontrado";
        };

        const type = findField('type');
        const normalizedType = /^retest$/i.test(type) ? "Retest" : /^test$/i.test(type) ? "Test" : "Não encontrado";

        return {
            type: normalizedType,
            cycle: findField('cycle'),
            sdTicket: findField('sdTicket')
        };
    };

    // 1. Extração prioritária do Alias para balizar a pesquisa de conglomerados (XP/Modal)
    let aliasMatch = htmlString.match(/(?:<td[^>]*>alias<\/td>|<th[^>]*>alias<\/th>)[\s\S]{0,1000}?<pre[^>]*>([^<]+)<\/pre>/i);
    let alias = aliasMatch ? decodeHtmlEntities(aliasMatch[1].trim()) : extractValue("alias");
    
    // 1.b Extração do Test Name (varia entre logs, tenta múltiplos formatos)
    const extractTestName = (str) => {
        // procura chave em tabelas/rows
        const byRow = extractRowValue('Test Name');
        if (byRow && byRow !== 'Não encontrado') return byRow;
        // tenta variações comuns
        const variants = ['TestName', 'test-name', 'test name', 'test_name', 'Test name'];
        for (const v of variants) {
            const val = extractValue(v);
            if (val && val !== 'Não encontrado') return val;
        }
        // procura título próximo de 'Test Summary' ou header contendo 'Test Name'
        const headerMatch = str.match(/Test Name\s*[\:\-]?\s*<\/.*?>\s*([^<\n\r]+)/i) || str.match(/<h1[^>]*>\s*Test Name\s*<\/h1>[\s\S]{0,200}?<pre[^>]*>([\s\S]*?)<\/pre>/i);
        if (headerMatch) return decodeHtmlEntities((headerMatch[1] || headerMatch[0]).trim());
        return 'Não encontrado';
    };
    const testName = extractTestName(htmlString);
    // Nome do plano (quando o log trouxer) para identificar planos com regras específicas.
    const planName = ['Plan Name', 'planName', 'Test Plan', 'plan_name']
        .map(extractValue)
        .find(value => value && value !== 'Não encontrado') || 'Não encontrado';

    const extractTestIdFromHeader = (str) => {
        const spanMatch =
            str.match(/<th[^>]*>\s*Test ID\s*<\/th>[\s\S]{0,500}?<span[^>]*>\s*([^<\s]+)\s*<\/span>/i) ||
            str.match(/<td[^>]*>\s*Test ID\s*<\/td>[\s\S]{0,500}?<span[^>]*>\s*([^<\s]+)\s*<\/span>/i);
        if (spanMatch) return decodeHtmlEntities(spanMatch[1].trim());

        const linkMatch = str.match(/log-detail\.html\?public=true(?:&amp;|&)?log=([A-Za-z0-9_-]+)/i);
        if (linkMatch) return decodeHtmlEntities(linkMatch[1].trim());

        return '';
    };

    const extractTestId = (str) => {
        const byRow = extractRowValue('Test ID');
        if (byRow && byRow !== 'NÃ£o encontrado') return byRow;
        const match = str.match(/<th>\s*Test ID\s*<\/th>[\s\S]{0,400}?<span>([^<]+)<\/span>/i);
        if (match) return decodeHtmlEntities(match[1].trim());
        const variants = ['TestId', 'testId', 'test-id', 'test_id'];
        for (const variant of variants) {
            const val = extractValue(variant);
            if (val && val !== 'NÃ£o encontrado') return val;
        }
        return 'NÃ£o encontrado';
    };
    const testId = extractTestIdFromHeader(htmlString) || extractTestId(htmlString);
    const runMetadata = extractRunMetadata();
    const extractHeaderDate = label => {
        const match = htmlString.match(new RegExp(`<th[^>]*>\\s*${label}\\s*<\\/th>[\\s\\S]{0,200}?<td[^>]*>\\s*([^<]+)`, 'i'));
        if (!match) return null;
        const raw = decodeHtmlEntities(match[1]).trim();
        const normalized = raw
            .replace(/\s*\(UTC\)\s*$/i, 'Z')
            .replace(/^(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2}:\d{2})Z$/, '$1T$2Z');
        const parsed = new Date(normalized);
        return Number.isNaN(parsed.getTime()) ? null : parsed;
    };
    // Resultado oficial do FVP no topo do log: <span class="label testResult-passed">PASSED</span>
    const fvpResultMatch = htmlString.match(/class=["'][^"']*\btestResult-([a-z]+)\b[^"']*["'][^>]*>\s*([A-Z_]+)\s*</i);
    const fvpResult = fvpResultMatch ? (fvpResultMatch[2] || fvpResultMatch[1]).toUpperCase() : '';
    // Pagamentos Pix rejeitados: status RJCT + rejectionReason { code, detail } no corpo da resposta.
    const extractPixRejections = () => {
        // Usa o texto decodificado; a âncora é o <table id="..."> mais próximo antes do RJCT.
        const text = decodeHtmlEntities(htmlString);
        const clean = str => str;
        const found = [];
        const byKey = new Map();
        const statusRegex = /"status"\s*:\s*"RJCT"/g;
        const pick = (src, key) => {
            const v = src && src.match(new RegExp(`"${key}"\\s*:\\s*"([^"]*)"`));
            return v ? v[1].trim() : '';
        };
        let m;
        while ((m = statusRegex.exec(text)) !== null) {
            // Objeto (sem chaves aninhadas) que contém o status RJCT, ex.: additionalInfo do FVP
            const start = text.lastIndexOf('{', m.index);
            const endIdx = text.indexOf('}', m.index);
            const obj = start >= 0 && endIdx >= 0 ? clean(text.slice(start + 1, endIdx)) : '';
            const window = clean(text.slice(Math.max(0, m.index - 3000), m.index + 3000));
            // Formato FVP: rejectionReasonCode / rejectionReasonDetail; alternativo: rejectionReason { code, detail }
            const nested = window.match(/"rejectionReason"\s*:\s*\{([^{}]*)\}/)?.[1];
            const code = pick(obj, 'rejectionReasonCode') || pick(nested, 'code');
            const detail = pick(obj, 'rejectionReasonDetail') || pick(nested, 'detail');
            const key = `${code}|${detail}`;
            if (byKey.has(key)) { byKey.get(key).count++; continue; }
            const tables = [...text.slice(0, m.index).matchAll(/<table[^>]*\sid=["']([^"']+)["'][^>]*>/gi)];
            const entry = { code, detail, logAnchor: tables.at(-1)?.[1] || '', count: 1 };
            byKey.set(key, entry);
            found.push(entry);
        }
        return found;
    };
    const pixRejections = extractPixRejections();
    // Outro teste foi iniciado com o mesmo alias antes deste terminar: exige reexecução.
    // O aviso pode aparecer em dois pontos do log: na entrada TEST-RUNNER (com alias e new_test_id)
    // e na entrada INTERRUPTED do módulo de teste ("Test was interrupted before it could complete...").
    const aliasConflictRegex = /alias\s+conflict|started\s+another\s+test\s+using\s+the\s+same\s+alias/i;
    const logItems = extractLogItems(htmlString);
    const aliasConflictItems = logItems.filter(item => aliasConflictRegex.test(item.message));
    const pickDetail = (items, key) => {
        for (const item of items) {
            const found = item.details.find(d => d.key.toLowerCase() === key);
            if (found && found.value) return found.value.replace(/^"|"$/g, '');
            const valueMatch = item.rawHtml.match(new RegExp(`<td[^>]*class=["']more-key["'][^>]*>\\s*${escapeRegex(key)}\\s*<\\/td>[\\s\\S]*?<td[^>]*class=["']more-value["'][^>]*>[\\s\\S]*?<pre[^>]*class=["'][^"']*more-(?:text|json|jwt)[^"']*["'][^>]*>([\\s\\S]*?)<\\/pre>`, 'i'));
            if (valueMatch) return decodeHtmlEntities(stripHtmlTags(valueMatch[1])).trim().replace(/^"|"$/g, '');
        }
        return '';
    };
    const hasAliasConflict = aliasConflictItems.length > 0;
    const aliasConflict = hasAliasConflict ? {
        alias: pickDetail(aliasConflictItems, 'alias'),
        newTestId: pickDetail(aliasConflictItems, 'new_test_id'),
        createdOn: pickDetail(aliasConflictItems, 'createdon'),
        locations: aliasConflictItems.map(item => ({
            source: item.source || '',
            result: item.result || '',
            logAnchor: item.rawHtml.match(/sid=["']([^"']+)["']/i)?.[1] || ''
        }))
    } : null;
    // Descrição do teste no cabeçalho do log (usada nos testes de DCR, que não têm outros dados a validar).
    const descriptionMatch = htmlString.match(/<(th|td)[^>]*>\s*(?:Test\s+)?Description\s*:?\s*<\/\1>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
    const testDescription = descriptionMatch
        ? decodeHtmlEntities(stripHtmlTags(descriptionMatch[2])).replace(/\s+/g, ' ').trim()
        : '';
    // Nos testes de DCR o erro aparece nas entradas TEST-RUNNER do log.
    const runnerItems = logItems.filter(item => /TEST[-_ ]?RUNNER/i.test(item.source));
    const runnerFailures = runnerItems.filter(item => isErrorLogItem(item) || aliasConflictItems.includes(item));
    const runnerErrors = (runnerFailures.length ? runnerFailures.slice(0, 5) : runnerItems.slice(-3)).map(item => ({
        message: item.message,
        details: item.details.map(d => `${d.key}: ${truncateText(d.value, 500)}`),
        logAnchor: item.rawHtml.match(/\sid=["']([^"']+)["']/i)?.[1] || ''
    }));
    const executionCreatedDate = extractHeaderDate('Created');
    const exportedDate = extractHeaderDate('Exported');

    // 2. Passa o alias para garantir que as buscas sejam isoladas por marca correta
    const definitiveData = extractDefinitiveAsId(htmlString, alias);
    const authServerInferido = inferAuthServerFromLog(htmlString, alias);

    let asId = "Não encontrado";
    let institutionName = "Não encontrado";
    let authServerResolution = 'first-match';
    let authServerIssuer = "Não encontrado";
    let authServerDiscoveryUrl = "Não encontrado";

    if (definitiveData && definitiveData.asId !== "Não encontrado") {
        asId = definitiveData.asId;
        institutionName = definitiveData.brandName;
        authServerResolution = 'endpoint-definitive-match';
        authServerIssuer = definitiveData.issuer;
        authServerDiscoveryUrl = definitiveData.discoveryUrl;
    } 
    else {
        asId = authServerInferido?.asId || extractJson("AuthorisationServerId");
        if (asId === "Não encontrado") asId = extractJson("authorisationServerId");
        if (asId === "Não encontrado") asId = extractJson("as_id");
        if (asId === "Não encontrado") asId = extractJson("as-id");
        
        if (asId === "Não encontrado") {
            const asIdMatch = htmlString.match(/(?:AuthorisationServerId|authorisationServerId|as_id|as-id)[\s\S]{0,250}?(?:>|&quot;|")([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:<|&quot;|")/i);
            if (asIdMatch) {
                asId = asIdMatch[1].toLowerCase();
            }
        }

        institutionName = authServerInferido?.name || extractJson("CustomerFriendlyName");
        if (institutionName === "Não encontrado") institutionName = extractJson("OrganisationName");
        
        if (authServerInferido) {
            authServerResolution = 'endpoint-match';
        }
        
        authServerIssuer = authServerInferido?.issuer || "Não encontrado";
        authServerDiscoveryUrl = authServerInferido?.discoveryUrl || "Não encontrado";
    }
    
    let cnpjDaInstituicao = extractJson("brazilCNPJ");
    if (cnpjDaInstituicao === "Não encontrado") {
        const regexNested = /(?:"|&quot;)businessEntity(?:"|&quot;)\s*:\s*\{[\s\S]{0,300}?(?:"|&quot;)identification(?:"|&quot;)\s*:\s*(?:"|&quot;)([^"&]+)(?:"|&quot;)/i;
        const matchNested = htmlString.match(regexNested);
        if (matchNested) cnpjDaInstituicao = decodeHtmlEntities(matchNested[1].trim());
    }

    let userAgentMatch = htmlString.match(/<td class="more-key">user-agent<\/td>[\s\S]{0,250}?<pre[^>]*>([^<]+)<\/pre>/i);
    let userAgentRaw = userAgentMatch ? decodeHtmlEntities(userAgentMatch[1].trim()) : extractValue("user-agent");
    
    let deviceLabel = `Outro`;
    if (userAgentRaw !== "Não encontrado") {
        let ua = userAgentRaw.toLowerCase();
        if (ua.includes("android")) deviceLabel = `Android`;
        else if (ua.includes("iphone") || ua.includes("ipad") || ua.includes("ios") || ua.includes("darwin")) deviceLabel = `iOS`;
        else if (ua.includes("windows") || ua.includes("macintosh") || ua.includes("linux")) deviceLabel = `Desktop`;
        else if (ua.includes("postman") || ua.includes("insomnia") || ua.includes("axios")) deviceLabel = `API Client`;
    }

    const creditorFields = [
        "creditorAccountIspb",
        "creditorAccountIssuer",
        "creditorAccountNumber",
        "creditorAccountAccountType",
        "creditorName",
        "creditorCpfCnpj"
    ];

    const creditor = creditorFields.reduce((acc, key) => {
        acc[key] = extractValue(key);
        return acc;
    }, {});
    const hasCreditorData = Object.values(creditor).some(value => value !== "Não encontrado");
    const hasCreditorCnpj = hasCnpjLikeValue(creditor.creditorCpfCnpj);

    const temBusinessEntity = hasMeaningfulBusinessEntity(htmlString);
    const temBrazilCnpj = hasMeaningfulBrazilCnpj(htmlString);

    return { 
        alias,
        testName,
        planName,
        asId,
        cnpj: cnpjDaInstituicao, 
        institutionName, 
        temBusinessEntity, 
        temBrazilCnpj, 
        device: deviceLabel,
        authServerResolution: authServerResolution,
        authServerIssuer: authServerIssuer,
        authServerDiscoveryUrl: authServerDiscoveryUrl,
        creditor,
        hasCreditorData,
        hasCreditorCnpj,
        testId,
        runType: runMetadata.type,
        runCycle: runMetadata.cycle,
        sdTicket: runMetadata.sdTicket,
        fvpResult,
        pixRejections,
        hasAliasConflict,
        aliasConflict,
        testDescription,
        runnerErrors,
        executionCreatedUtc: executionCreatedDate?.toISOString() || '',
        executionCreatedBrasilia: formatBrasiliaDate(executionCreatedDate),
        exportedBrasilia: formatBrasiliaDate(exportedDate),
        executionToExportDifference: executionCreatedDate && exportedDate
            ? formatTimeDifference(exportedDate.getTime() - executionCreatedDate.getTime())
            : 'Não calculada'
    };
}

function extractRequestOrigin(htmlString, logAnchor) {
    if (!logAnchor) return null;
    const anchorPosition = htmlString.search(
        new RegExp(`id=["']${logAnchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i')
    );
    if (anchorPosition < 0) return null;

    const contextStart = Math.max(0, anchorPosition - 140000);
    const contextEnd = Math.min(htmlString.length, anchorPosition + 15000);
    const context = htmlString.slice(contextStart, contextEnd);
    const detailRegex = /<td[^>]*class=["']more-key["'][^>]*>\s*([^<]+?)\s*<\/td>[\s\S]*?<pre[^>]*class=["'][^"']*more-(?:text|json|jwt)[^"']*["'][^>]*>([\s\S]*?)<\/pre>/gi;
    let detailMatch;
    let method = '';
    let url = '';
    let status = '';
    let requestLogAnchor = '';

    while ((detailMatch = detailRegex.exec(context)) !== null) {
        const key = stripHtmlTags(detailMatch[1]).toLowerCase();
        const value = decodeHtmlEntities(stripHtmlTags(detailMatch[2])).trim();
        if (/^request_method$/.test(key)) method = value;
        if (/^(?:request_uri|request_url|protected_resource_url)$/.test(key)) {
            url = value;
            status = '';
            const tablesBeforeDetail = [
                ...context.slice(0, detailMatch.index).matchAll(/<table[^>]*\sid=["']([^"']+)["'][^>]*>/gi)
            ];
            requestLogAnchor = tablesBeforeDetail.at(-1)?.[1] || '';
        }
        if (/^redirect_to_authorization_endpoint$/.test(key)) {
            url = value;
            status = '';
            method = 'GET';
            const tablesBeforeDetail = [
                ...context.slice(0, detailMatch.index).matchAll(/<table[^>]*\sid=["']([^"']+)["'][^>]*>/gi)
            ];
            requestLogAnchor = tablesBeforeDetail.at(-1)?.[1] || '';
        }
        if (/^response_status_code$/.test(key)) status = value;
    }

    if (!url && !method) return null;
    return {
        method: method || 'Método não identificado',
        url: url || 'Endpoint não identificado',
        status,
        logAnchor: requestLogAnchor
    };
}

function analyzeFvpLogs(htmlString) {
    const metadata = extractMetadata(htmlString); 
    const resultados = [];
    const isInterrupted = /Status:\s*(?:<[^>]+>\s*)*INTERRUPTED/i.test(htmlString) || /Result:\s*(?:<[^>]+>\s*)*INTERRUPTED/i.test(htmlString);
    metadata.isInterrupted = isInterrupted;
    
    const failureBlockRegex = /<b[^>]*>\s*Failure summary\s*:?\s*<\/b>([\s\S]{0,1500}?)<\/td>/gi;
    let match;

    while ((match = failureBlockRegex.exec(htmlString)) !== null) {
        const failureBlock = match[1];
        const failureLinkRegex = /<a[^>]*href=["']#([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
        let failureLinkMatch;
        let encontrouAtalho = false;

        while ((failureLinkMatch = failureLinkRegex.exec(failureBlock)) !== null) {
            const erroLimpo = decodeHtmlEntities(
                failureLinkMatch[2].replace(/<\/?[^>]+(>|$)/g, "")
            ).trim();

            if (erroLimpo) {
                resultados.push({
                    summary: erroLimpo,
                    logAnchor: failureLinkMatch[1],
                    requestOrigin: extractRequestOrigin(htmlString, failureLinkMatch[1])
                });
                encontrouAtalho = true;
            }
        }

        if (!encontrouAtalho) {
            const erroLimpo = decodeHtmlEntities(
                failureBlock.replace(/<li[^>]*>/gi, "\n- ").replace(/<\/?[^>]+(>|$)/g, "")
            ).trim();
            if (erroLimpo) resultados.push({ summary: erroLimpo });
        }
    }

    if (isInterrupted && resultados.length === 0) {
        resultados.push({ isInterrupted: true, summary: "O módulo de teste foi INTERROMPIDO fatalmente pelo FVP." });
    } else if (resultados.length === 0) {
        resultados.push({ sucesso: true, summary: "" });
    }
    
    return { metadata, resultados };
}

// -------------------------------------------------------------
// VALIDADOR FINAL (COM ÍCONES SVG DE ALTO NÍVEL)
// -------------------------------------------------------------
// Exibe a grade de metadados do log (AS-ID, Test Name, Ciclo, SD Ticket...).
// Desabilitada: a conferência desses dados é feita pela Correlação SIGC. Troque para true para voltar a exibir.
const SHOW_LOG_METADATA = false;

function generateFileBlock(fileName, meta, resultados, evidencias, htmlBlobUrl, testPassed) {
    
    let validacaoHtml = "";
    let validacaoInstHtml = "";
    // Teste com Result PASSED no FVP é aprovado: as conferências do validador viram apenas avisos.
    const fvpPassed = meta.fvpResult === 'PASSED';
    const hasDetectedCnpj = !!(meta.cnpj && meta.cnpj !== "Não encontrado");
    
    const resolutionHintHtml = meta.authServerResolution === 'endpoint-definitive-match'
        ? `<div class="resolution-hint exact">${lucideIcon('search', 16)} <strong>Validação Exata:</strong> Marca isolada com precisão no momento do handshake (GetAuthServerFromParticipantsEndpoint).</div>`
        : meta.authServerResolution === 'endpoint-match' 
        ? `<div class="resolution-hint">Marca resolvida pelo endpoint exercitado no teste: <strong>${meta.authServerIssuer}</strong></div>`
        : "";

    // Ícones SVG Vetorizados
    const iconSuccess = lucideIcon('check', 20);
    const iconError = lucideIcon('x', 20);
    const iconWarning = lucideIcon('triangle-alert', 20);
    const validationIcons = { success: iconSuccess, error: iconError, warning: iconWarning };

    const safeAlias = meta.alias && meta.alias !== "Não encontrado" ? meta.alias.toLowerCase() : "";
    const safeFileName = fileName ? fileName.toLowerCase() : "";

    const segment = detectTestSegment(fileName, meta.alias);
    const isPF = segment.isPF;
    const isPJ = segment.isPJ;
    let tipoTesteLabel = "Não Identificado";

    const temBusiness = meta.temBusinessEntity;
    const temCnpj = meta.temBrazilCnpj;
    
    const isCustomDataUnique = /customer[_-]data[_-]unique/.test(safeFileName) || /customer[_-]data[_-]unique/.test(safeAlias);

    // 1. Validação de Estrutura PF / PJ 
    // Se não houver indicação clara no alias/nome do arquivo, usa evidências no próprio log
    // Observação: não forçar PJ apenas por presença de BusinessEntity ou BrazilCNPJ —
    // testes PF podem conter essas strings sem serem considerados erro.
    let resolvedIsPF = isPF;
    let resolvedIsPJ = isPJ;
    if (!resolvedIsPF && !resolvedIsPJ) {
        // inferir PJ apenas quando houver CNPJ real ou estrutura PJ completa no log
        if (meta.hasCreditorCnpj || (hasDetectedCnpj && temBusiness && temCnpj)) {
            resolvedIsPJ = true;
        } else {
            resolvedIsPF = true;
        }
    }

    if (resolvedIsPF) {
        tipoTesteLabel = "Pessoa Física (PF)";
        let vazados = [];

        if (hasDetectedCnpj && temBusiness) vazados.push("BusinessEntity");
        if (hasDetectedCnpj && temCnpj && !isCustomDataUnique) vazados.push("BrazilCNPJ");

        const pfStructuralFailureIgnored = !resultados.some(result => result.isInterrupted) && hasOnlyPfStructuralFailures(resultados);
        if (pfStructuralFailureIgnored) {
            testPassed = true;
        }

        if (vazados.length > 0) {
            // Presença de campos PJ em logs PF não reprova automaticamente; mostra alerta apenas
            validacaoHtml = `
            <div class="validation-box warning">
                ${iconWarning}
                <div><strong>Estrutura PF — Observação:</strong> Campos detectados (${vazados.join(' e ')}), porém não caracterizam falha em testes PF.${pfStructuralFailureIgnored ? "<span class='validation-note'>Falha estrutural do FVP por campo PJ ausente foi tratada como falso positivo de PF.</span>" : ""}</div>
            </div>`;
        } else {
            let avisoExtra = (temCnpj && isCustomDataUnique) ? `<span class='validation-note'>${lucideIcon('triangle-alert', 16)} <span><b>Auditoria Automática:</b> A tag 'brazilCnpj' foi detectada no log, mas ignorada pela regra de exceção do teste <i>customer_data_unique</i>.</span></span>` : "";
            if (pfStructuralFailureIgnored) avisoExtra += "<span class='validation-note'>Falha estrutural do FVP por campo PJ ausente foi tratada como falso positivo de PF.</span>";
            validacaoHtml = `
            <div class="validation-box success">
                ${iconSuccess}
                <div><strong>Segmento PF:</strong> Estrutura compatível com pessoa física.${avisoExtra}</div>
            </div>`;
        }
    } else if (resolvedIsPJ) {
        tipoTesteLabel = "Pessoa Jurídica (PJ)";
        let faltantes = [];
        if(!temBusiness) faltantes.push("BusinessEntity");
        if(!temCnpj) faltantes.push("BrazilCNPJ");
        
        if (faltantes.length > 0 && fvpPassed) {
            validacaoHtml = `
            <div class="validation-box warning">
                ${iconWarning}
                <div><strong>Estrutura PJ Incompleta:</strong> Falta o campo ${faltantes.join(' e ')}.<span class="validation-note">O FVP aprovou o teste (Result: PASSED); confira os dados PJ manualmente.</span></div>
            </div>`;
        } else if (faltantes.length > 0) {
            validacaoHtml = `
            <div class="validation-box error">
                ${iconError}
                <div><strong>Estrutura PJ Incompleta:</strong> Falta o campo ${faltantes.join(' e ')}.</div>
            </div>`;
            testPassed = false;
        } else {
            validacaoHtml = `
            <div class="validation-box success">
                ${iconSuccess}
                <div><strong>Estrutura PJ Correta:</strong> Campos obrigatórios presentes no log.</div>
            </div>`;
        }
    }

    // 2. Validação por AS-ID (Fonte Primária)
    let transmissoraEncontrada = null;
    const logAsId = meta.asId;
    const logNome = meta.institutionName;
    
    transmissoraEncontrada = dbAsId[logAsId] ? { ...dbAsId[logAsId], id: logAsId } : null;

    if (transmissoraEncontrada) {
        const normalize = str => str.toLowerCase().replace(/[^a-z0-9]/gi, '');
        const nomeNoLogNorm = logNome !== "Não encontrado" ? normalize(logNome) : "";
        const nomeValidoNorm = normalize(transmissoraEncontrada.nome);
        
        const nomesCorrespondem = nomeNoLogNorm && (
            nomeNoLogNorm.includes(nomeValidoNorm) || 
            nomeValidoNorm.includes(nomeNoLogNorm)
        );
        
        if (nomesCorrespondem) {
            validacaoInstHtml = `
            <div class="validation-box success">
                ${iconSuccess}
                <div><strong>AS-ID Validado:</strong> O log pertence à marca <b>${transmissoraEncontrada.nome}</b> (AS-ID: ${logAsId})<br><span class="validation-detail">Endpoint base usado na identificação: ${meta.authServerIssuer}</span></div>
            </div>`;
        } else {
            validacaoInstHtml = `
            <div class="validation-box success">
                ${iconSuccess}
                <div><strong>AS-ID Validado:</strong> O log pertence à marca <b>${transmissoraEncontrada.nome}</b> (AS-ID: ${logAsId})<br><span class="validation-detail">Endpoint base usado na identificação: ${meta.authServerIssuer}</span><span class="validation-note">${lucideIcon('triangle-alert', 16)} Nota: O nome no log ("${logNome}") difere do nome cadastrado.</span></div>
            </div>`;
        }
        meta.institutionName = transmissoraEncontrada.nome;
    } else if (logAsId === "Não encontrado" || !logAsId) {
        validacaoInstHtml = `
        <div class="validation-box warning">
            ${iconWarning}
            <div><strong>Erro de Leitura:</strong> Cabeçalho FVP não identificado no log. AS-ID não encontrado.<span class="validation-note">O resultado do teste segue o FVP; confira a marca manualmente.</span></div>
        </div>`;
    } else {
        // AS-ID fora da base embarcada é falta de cadastro, não falha do teste: só avisa, sem reprovar.
        validacaoInstHtml = `
        <div class="validation-box warning">
            ${iconWarning}
            <div><strong>AS-ID Não Cadastrado:</strong> O log contém AS-ID <strong>${logAsId}</strong> (instituição: "${logNome}"), mas não está na base de dados.<span class="validation-note">O resultado do teste segue o FVP; inclua este AS-ID na base para validar a marca.</span></div>
        </div>`;
    }

    const ispbValidation = buildIspbValidation(meta, transmissoraEncontrada, validationIcons);
    if (!ispbValidation.passed) testPassed = false;
    if (fvpPassed) testPassed = true;
    if (meta.isInterrupted) testPassed = false;

    // Trava de mesmo ISPB: invalida o teste mesmo com Result PASSED no FVP.
    const sameIspbGuard = buildSameIspbGuard(fileName, meta, transmissoraEncontrada, validationIcons);
    if (sameIspbGuard.blocked) testPassed = false;
    // Conflito de alias interrompe o teste: nunca é aprovado.
    if (meta.hasAliasConflict) testPassed = false;

    const borderStatusClass = testPassed ? 'report-passed' : 'report-failed';
    const dataStatus = testPassed ? 'passed' : 'failed';

    const failureSummaries = resultados.filter(result => result.summary && !result.sucesso);
    const failureSummaryHtml = failureSummaries.length ? `
        <div class="failure-summary-card">
            <strong>Failure summary:</strong>
            <ul>
                ${failureSummaries.map(result => `
                    <li>
                        <span>${escapeHtml(result.summary).replace(/\n/g, '<br>')}</span>
                        ${result.requestOrigin ? `
                            <div class="failure-request-origin">
                                <strong>Origem:</strong>
                                <span class="http-method">${escapeHtml(result.requestOrigin.method)}</span>
                                <code>${escapeHtml(result.requestOrigin.url)}</code>
                                ${result.requestOrigin.status ? `<span class="http-status">${escapeHtml(result.requestOrigin.status)}</span>` : ''}
                            </div>` : ''}
                        ${result.logAnchor ? `
                            <a class="failure-summary-link" href="${htmlBlobUrl}#${encodeURIComponent(result.logAnchor)}" target="_blank">
                                Ir para o erro
                            </a>` : ''}
                        ${result.requestOrigin?.logAnchor ? `
                            <a class="failure-summary-link endpoint-link" href="${htmlBlobUrl}#${encodeURIComponent(result.requestOrigin.logAnchor)}" target="_blank">
                                Ir à origem no log
                            </a>` : ''}
                    </li>
                `).join('')}
            </ul>
        </div>` : '';

    const pixRejectionHtml = (meta.pixRejections || []).length ? `
        <div class="failure-summary-card pix-rjct-card">
            <strong>Pagamento rejeitado (RJCT):</strong>
            <ul>
                ${meta.pixRejections.map(r => `
                    <li>
                        <span><strong>Código:</strong> ${escapeHtml(r.code || 'não informado')}</span><br>
                        <span><strong>Detalhe:</strong> ${escapeHtml(r.detail || 'não informado')}</span>
                        ${r.count > 1 ? `<br><span class="validation-note">Ocorre ${r.count} vezes no log; o link abre a primeira.</span>` : ''}
                        ${r.logAnchor ? `<div class="failure-request-origin"><a class="failure-summary-link" href="${htmlBlobUrl}#${encodeURIComponent(r.logAnchor)}" target="_blank">Ir para o RJCT no log</a></div>` : ''}
                    </li>`).join('')}
            </ul>
        </div>` : '';

    const knownValue = value => value && value !== 'Não encontrado' && value !== 'NÃ£o encontrado' ? value : '';
    const conflict = meta.aliasConflict || {};
    const conflictAlias = conflict.alias || knownValue(meta.alias);
    const rerunText = [
        `Olá! O teste ${knownValue(meta.testName) || fileName}${knownValue(meta.testId) ? ` (Test ID ${meta.testId})` : ''} foi interrompido pelo FVP por conflito de alias: outro teste${conflict.newTestId ? ` (Test ID ${conflict.newTestId})` : ''} foi iniciado com o mesmo alias${conflictAlias ? ` (${conflictAlias})` : ''} antes de este terminar.`,
        'Por favor, reexecute o teste e conclua todas as etapas antes de iniciar o próximo.',
        'Confira também se o alias da configuração é único (por exemplo, incluindo o nome da empresa).'
    ].join('\n');
    const conflictLocations = (conflict.locations || []).map(loc => {
        const label = /TEST[-_ ]?RUNNER/i.test(loc.source) ? 'TEST-RUNNER' : `${loc.source || 'módulo de teste'}${loc.result ? ` (${loc.result.toUpperCase()})` : ''}`;
        return loc.logAnchor
            ? `<li><a class="failure-summary-link" href="${htmlBlobUrl}#${encodeURIComponent(loc.logAnchor)}" target="_blank">Ir para ${escapeHtml(label)} no log</a></li>`
            : `<li>${escapeHtml(label)}</li>`;
    }).join('');
    const aliasConflictHtml = meta.hasAliasConflict ? `
        <div class="failure-summary-card alias-conflict-card">
            <strong>Atenção: conflito de alias. O teste precisa ser reexecutado.</strong>
            <p>Outro teste foi iniciado com o mesmo alias antes de este terminar.</p>
            ${conflictAlias ? `<p><strong>Alias em conflito:</strong> <code>${escapeHtml(conflictAlias)}</code></p>` : ''}
            ${conflict.newTestId ? `<p><strong>Teste que causou o conflito (new_test_id):</strong> <code>${escapeHtml(conflict.newTestId)}</code></p>` : ''}
            ${conflict.createdOn ? `<p><strong>Interrompido em:</strong> ${escapeHtml(conflict.createdOn)}</p>` : ''}
            ${conflictLocations ? `<p><strong>Onde aparece no log:</strong></p><ul>${conflictLocations}</ul>` : ''}
            <p><strong>Sugestão de texto para o QA:</strong><br>${escapeHtml(rerunText).replace(/\n/g, '<br>')}</p>
            <button type="button" class="btn-view-log btn-sigc-copy" data-copy-text="${escapeHtml(rerunText)}">Copiar texto para o QA</button>
        </div>` : '';

    const interruptedNoticeHtml = meta.isInterrupted && !meta.hasAliasConflict ? `
        <div class="failure-summary-card interrupted-test-card">
            <strong>Teste interrompido: a execução não foi concluída.</strong>
            <p>O resultado permanece como falha. Reexecute o teste e conclua todas as etapas antes de iniciar outro teste.</p>
        </div>` : '';

    const isDcrTest = /(^|[^a-z])dcr([^a-z]|$)|dynamic[\s_-]*client/i.test(`${fileName} ${meta.testName || ''}`);
    const dcrDescriptionHtml = isDcrTest ? `
        <div class="failure-summary-card dcr-description-card">
            <strong>Teste de DCR: validar pela descrição e pelo TEST-RUNNER</strong>
            <p>${escapeHtml(meta.testDescription || 'Descrição não encontrada. Confira no log.')}</p>
            <p><strong>TEST-RUNNER:</strong>${(meta.runnerErrors || []).length ? '' : ' nenhuma entrada encontrada. Confira no log.'}</p>
            <ul>
                ${(meta.runnerErrors || []).map(error => `
                    <li>
                        <span>${escapeHtml(error.message || 'Entrada sem mensagem')}</span>
                        ${error.details.map(detail => `<br><code>${escapeHtml(detail)}</code>`).join('')}
                        ${error.logAnchor ? `<div class="failure-request-origin"><a class="failure-summary-link" href="${htmlBlobUrl}#${encodeURIComponent(error.logAnchor)}" target="_blank">Ir para o erro no log</a></div>` : ''}
                    </li>`).join('')}
            </ul>
        </div>` : '';

    // Dados enviados para a correlação com o SIGC Retestes (extensão do navegador)
    const sigcCheckId = registerSigcPayload({
        fileName,
        sdTicket: meta.sdTicket,
        cycle: meta.runCycle,
        asId: meta.asId,
        alias: meta.alias,
        testName: meta.testName,
        testId: meta.testId,
        institutionName: meta.institutionName,
        brandName: transmissoraEncontrada?.nome || '',
        segment: resolvedIsPF ? 'PF' : resolvedIsPJ ? 'PJ' : '',
        testPassed,
        runType: meta.runType,
        device: meta.device,
        executionDate: meta.executionCreatedUtc ? String(meta.executionCreatedBrasilia).split(',')[0].trim() : ''
    });
    // Busca automática só para testes com SD; leitura do pop-up aberto em cada módulo do SIGC.
    const sigcReadButtons = Object.entries(SIGC_READ_PAGES).map(([page, name]) => `
                <button type="button" class="btn-view-log btn-sigc-read" data-sigc-id="${sigcCheckId}" data-sigc-page="${page}" title="Lê o pop-up do teste que já está aberto na tela ${name} do SIGC, sem pesquisar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    Ler ${name}
                </button>`).join('');
    const sigcButtonHtml = (sigcPayloads[sigcCheckId]?.module === 'retestes'
        ? `<button type="button" class="btn-view-log btn-sigc-check" data-sigc-id="${sigcCheckId}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    Conferir no SIGC
                </button>`
        : '') + sigcReadButtons;

    let html = `
    <div class="file-report ${borderStatusClass}" data-status="${dataStatus}">
        <h3 class="file-header">
            <div class="file-title">
                ${lucideIcon('file-text', 20)} ${fileName}
                <span class="badge badge-${resolvedIsPF ? 'pf' : resolvedIsPJ ? 'pj' : 'neutral'}">${tipoTesteLabel}</span>
            </div>
            <div class="card-actions">
                <a href="${htmlBlobUrl}" target="_blank" class="btn-view-log">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    Abrir Log
                </a>
                ${sigcButtonHtml}
            </div>
        </h3>
        ${sigcCheckId ? `<div class="sigc-result" id="sigc-result-${sigcCheckId}" hidden></div>` : ''}

        ${validacaoInstHtml}
        ${sameIspbGuard.blocked ? '' : sameIspbGuard.html}
        ${ispbValidation.html}
        ${resolutionHintHtml}
        ${validacaoHtml}
        ${aliasConflictHtml}
        ${interruptedNoticeHtml}
        ${dcrDescriptionHtml}
        ${pixRejectionHtml}
        ${failureSummaryHtml}

        ${SHOW_LOG_METADATA ? `
        <div class="metadata-grid">
            <div class="metadata-item"><span>Auth. Server ID Oficial</span><strong>${meta.asId}</strong></div>
            <div class="metadata-item"><span>Marca Identificada</span><strong>${meta.institutionName}</strong></div>
            ${meta.testName && meta.testName !== "Não encontrado" ? `<div class="metadata-item"><span>Test Name</span><strong>${meta.testName}</strong></div>` : ``}
            ${meta.testId && meta.testId !== "Não encontrado" ? `<div class="metadata-item"><span>Test ID</span><strong>${meta.testId}</strong></div>` : ``}
            ${meta.runType && meta.runType !== "Não encontrado" ? `<div class="metadata-item"><span>Tipo da Execução</span><strong>${meta.runType}</strong></div>` : ``}
            ${meta.runCycle && meta.runCycle !== "Não encontrado" ? `<div class="metadata-item"><span>Ciclo</span><strong>${meta.runCycle}</strong></div>` : ``}
            ${meta.sdTicket && meta.sdTicket !== "Não encontrado" ? `<div class="metadata-item"><span>SD Ticket</span><strong>${meta.sdTicket}</strong></div>` : ``}
            <div class="metadata-item"><span>Alias da Execução</span><strong>${meta.alias}</strong></div>
            ${meta.executionCreatedUtc ? `<div class="metadata-item"><span>Início da Execução — Brasília</span><strong>${meta.executionCreatedBrasilia}</strong></div>` : ``}
            ${meta.exportedBrasilia !== "Não identificado" ? `<div class="metadata-item"><span>Exportação do Log — Brasília</span><strong>${meta.exportedBrasilia}</strong></div>` : ``}
            ${meta.executionToExportDifference !== "Não calculada" ? `<div class="metadata-item"><span>Execução até Exportação</span><strong>${meta.executionToExportDifference}</strong></div>` : ``}
            ${meta.authServerIssuer && meta.authServerIssuer !== "Não encontrado" ? `<div class="metadata-item"><span>Endpoint Base Utilizado</span><strong>${meta.authServerIssuer}</strong></div>` : ""}
            <div class="metadata-item"><span>Dispositivo / Client</span><strong>${meta.device}</strong></div>
            ${meta.cnpj && meta.cnpj !== "Não encontrado" ? `<div class="metadata-item"><span>CNPJ Detectado</span><strong>${meta.cnpj}</strong></div>` : ""}
        </div>
        ` : ``}
    `;

    if (!testPassed || evidencias.mostrarPainel) {
        const c = evidencias.checklist;
        const logImages = evidencias.imagensDoLog;
        const looseFiles = evidencias.imagens;
        const needsVisualCheck = evidencias.imagensNaoIdentificadas > 0;

        const warnings = [];
        if (!logImages.length) {
            warnings.push(looseFiles.length
                ? `Há ${looseFiles.length} arquivo(s) solto(s) no ZIP, mas nenhuma imagem anexada no log.`
                : 'Nenhuma imagem anexada no log.');
        }
        const repeated = logImages.filter(img => img.repetida).length;
        if (repeated) warnings.push(`${repeated} imagem(ns) repetida(s) no log.`);

        const checklistItems = [
            ['Comprovante de Saldo', c.saldo],
            ['Captura da Versão do App', c.versaoApp],
            ['Evidência do Erro', c.erro]
        ];
        const checklistHtml = checklistItems.map(([label, found]) => {
            if (found) return `<li class="checklist-ok">${iconSuccess} ${label}</li>`;
            if (needsVisualCheck) return `<li class="checklist-review">${lucideIcon('camera', 16)} ${label}: conferir visualmente</li>`;
            return `<li class="checklist-missing">${iconError} ${label}</li>`;
        }).join('');
        const missing = !needsVisualCheck && checklistItems.some(([, found]) => !found);
        const cssClass = warnings.length || missing ? 'nok' : 'ok';

        const galleryId = 'gal_' + Math.random().toString(36).substr(2, 9);
        const galleryImages = [...logImages, ...looseFiles.filter(img => !img.isPdf)];
        window.evidenceGalleries[galleryId] = galleryImages;

        const thumbHtml = (img, details = '') => `
            <div class="evidence-item" onclick="openLightbox('${galleryId}', ${galleryImages.indexOf(img)})">
                <img src="${img.url}" class="evidence-thumb" alt="${escapeHtml(img.nome)}" title="Clique para ampliar" />
                <span class="evidence-name">${escapeHtml(img.nome)}</span>
                ${details}
            </div>`;

        const logGalleryHtml = logImages.length ? `
            <p class="evidence-group-title">Anexadas no log (${logImages.length})</p>
            <div class="evidence-gallery">
                ${logImages.map(img => thumbHtml(img, `
                    ${img.horario ? `<span class="evidence-name">${escapeHtml(img.horario)}</span>` : ''}
                    ${img.repetida ? '<span class="evidence-name">Repetida</span>' : ''}
                    ${img.logAnchor ? `<a class="failure-summary-link evidence-name" href="${htmlBlobUrl}#${encodeURIComponent(img.logAnchor)}" target="_blank" onclick="event.stopPropagation()">Ver no log</a>` : ''}`)).join('')}
            </div>` : '';

        const looseGalleryHtml = looseFiles.length ? `
            <p class="evidence-group-title">Arquivos soltos no ZIP (${looseFiles.length})</p>
            <div class="evidence-gallery">
                ${looseFiles.map(img => img.isPdf ? `
                    <div class="evidence-item">
                        <a href="${img.url}" target="_blank" class="evidence-file" aria-label="Abrir ${escapeHtml(img.nome)}">
                            ${lucideIcon('file-text', 20)}
                        </a>
                        <span class="evidence-name">${escapeHtml(img.nome)}</span>
                    </div>` : thumbHtml(img)).join('')}
            </div>` : '';

        html += `
            <div class="checklist-box ${cssClass}">
                <strong class="checklist-title">${lucideIcon('camera', 18)} Auditoria de Evidências Anexadas:</strong>
                ${warnings.map(warning => `<p class="evidence-warning">${lucideIcon('triangle-alert', 16)} ${warning}</p>`).join('')}
                <ul class="${galleryImages.length > 0 ? 'has-gallery' : ''}">${checklistHtml}</ul>
                ${logGalleryHtml}
                ${looseGalleryHtml}
            </div>
        `;
    }

    html += `</div>`;
    return { html, isPassed: testPassed, sameIspbAlert: sameIspbGuard.blocked ? sameIspbGuard.alert : null };
}

// -------------------------------------------------------------
// CORRELAÇÃO COM O SIGC RETESTES (via extensão "QA Analytics - Correlação SIGC")
// A extensão usa a sessão já logada no navegador; nenhum dado é armazenado.
// -------------------------------------------------------------
// Módulos do SIGC onde o pop-up aberto pode ser lido (mesmas chaves da extensão).
const SIGC_READ_PAGES = { retestes: 'Reteste', grupo: 'Qualidade', execucao: 'Execução' };
// Lista de chamados do Service Desk do Open Finance, onde o reteste é respondido.
const SERVICE_DESK_URL = 'https://servicedesk.openfinancebrasil.org.br/HelpDesk.jsp?fromId=List&showFirstPage=true';
const sigcPayloads = {};
const sigcPendingRequests = {};
let sigcPayloadSeq = 0;

function isSigcMissing(value) {
    return !value || /^n.{1,3}o encontrado$/i.test(String(value).trim());
}

// Retestes podem ter mais de um SD Ticket ("245699, 243070"): lista todos, sem repetir.
function sdTicketList(value) {
    return [...new Set(String(value ?? '').split(/[,;/|\s]+/).map(part => part.replace(/\D/g, '')).filter(Boolean))];
}

function primarySdTicket(value) {
    return sdTicketList(value)[0] || '';
}

// "001" e "1" são o mesmo SD.
function sameSdTicket(a, b) {
    return String(a).replace(/^0+(?=\d)/, '') === String(b).replace(/^0+(?=\d)/, '');
}

// Sem SD Ticket = teste de grupo: conferido pelo pop-up aberto na tela de Qualidade do SIGC.
function registerSigcPayload(payload) {
    const tickets = sdTicketList(payload.sdTicket);
    if (isSigcMissing(payload.sdTicket) || !tickets.length) {
        payload.module = 'grupo';
        payload.sdTicket = '';
    } else {
        payload.module = 'retestes';
        payload.sdTicketOriginal = payload.sdTicket;
        payload.sdTickets = tickets;
        payload.sdTicket = tickets[0];
    }
    const id = `sigc${++sigcPayloadSeq}`;
    sigcPayloads[id] = payload;
    return id;
}

function isSigcExtensionReady() {
    return document.documentElement.dataset.sigcExtension === 'ready';
}

function requestSigcCheck(payload) {
    return new Promise(resolve => {
        const requestId = `req-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        sigcPendingRequests[requestId] = resolve;
        window.postMessage({ source: 'qa-validator', type: 'SIGC_CHECK', requestId, payload }, '*');
    });
}

window.addEventListener('message', event => {
    if (event.source !== window) return;
    const data = event.data;
    if (!data || data.source !== 'sigc-extension' || data.type !== 'SIGC_RESULT') return;
    const resolve = sigcPendingRequests[data.requestId];
    if (!resolve) return;
    delete sigcPendingRequests[data.requestId];
    resolve(data.result);
});

// Test ID de um link do FVP: o parâmetro "log" da URL.
function sigcLinkTestId(link) {
    try {
        return (new URL(link).searchParams.get('log') || '').trim();
    } catch (_) {
        return (String(link).match(/[?&]log=([^&#\s]+)/) || [])[1] || '';
    }
}

function compareSigcFields(payload, sigc) {
    const norm = value => String(value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const checks = [];

    const add = (label, logValue, sigcValue, comparator, level = 'error') => {
        if (isSigcMissing(logValue)) {
            checks.push({ label, logValue: 'Não disponível no log', sigcValue: sigcValue || '—', status: 'neutral' });
            return;
        }
        if (!sigcValue) {
            checks.push({ label, logValue, sigcValue: 'Não encontrado no SIGC', status: 'warning' });
            return;
        }
        const matches = comparator(logValue, sigcValue);
        checks.push({ label, logValue, sigcValue, status: matches ? 'success' : level, mismatch: !matches });
    };

    // Log com vários SDs: confere se o SD do SIGC é qualquer um deles (SIGC 002 e log "001, 002" aprova).
    const logTickets = payload.sdTickets?.length ? payload.sdTickets : sdTicketList(payload.sdTicket);
    const matchedSd = sdTicketList(sigc.serviceDesk).find(sd => logTickets.some(logSd => sameSdTicket(logSd, sd)));
    add('SD Ticket', payload.sdTicket, sigc.serviceDesk, () => Boolean(matchedSd));
    const sdCheck = checks[checks.length - 1];
    if (sdCheck.status === 'success') {
        // SD confirmado no SIGC: botão para copiar o número e colar no Service Desk.
        sdCheck.copyText = matchedSd;
        if (logTickets.length > 1) sdCheck.logValue = `${matchedSd} (no log: ${logTickets.join(', ')})`;
    } else if (logTickets.length > 1 && sdCheck.status !== 'neutral') {
        sdCheck.logValue = `${logTickets.join(', ')} (nenhum confere com o SIGC)`;
    }
    // Ciclo: só exibido na tela (log x SIGC), sem marcar como certo ou errado.
    checks.push({ label: 'Ciclo', logValue: isSigcMissing(payload.cycle) ? 'Não disponível no log' : payload.cycle, sigcValue: sigc.ciclo || 'Não encontrado no SIGC', status: 'neutral' });
    add('AS-ID', payload.asId, sigc.asId, (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase());
    add('Alias', payload.alias, sigc.alias, (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase());

    // O link do FVP traz o Test ID em "log=" (log-detail.html?log=<Test ID>): mostra a qual evidência ele está vinculado.
    const testId = String(payload.testId || '').trim();
    const linkedEvidences = (sigc.evidencias || []).filter(item => item.link)
        .map(item => ({ ...item, logId: sigcLinkTestId(item.link) }));
    const linkedEvidence = linkedEvidences.find(item => item.logId === testId);
    add('Test ID no link', testId,
        linkedEvidence
            ? `${linkedEvidence.nome}: ${linkedEvidence.link}`
            : linkedEvidences.map(item => `${item.nome}: ${item.logId || 'sem Test ID no link'}`).join(' / '),
        () => !!linkedEvidence);

    // Tentativas (1ª/2ª/3ª) só existem em alguns módulos do SIGC; sem elas a linha não aparece.
    const testIds = (sigc.testIds || []).map(item => item.valor);
    if (testIds.length) {
        const matchedAttempt = (sigc.testIds || []).find(item => item.valor.trim() === testId);
        add('Test_ID', payload.testId, testIds.join(' / '),
            () => !!matchedAttempt);
        if (matchedAttempt) checks[checks.length - 1].sigcValue = `${matchedAttempt.valor} (${matchedAttempt.tentativa})`;
    }

    add('Teste principal', payload.testName, sigc.testePrincipal,
        (a, b) => norm(b).includes(norm(a)) || norm(a).includes(norm(b)), 'warning');

    const nameMatches = (logName, sigcName) => {
        const s = norm(sigcName);
        return [logName, payload.brandName].some(name => {
            const n = norm(name);
            return n && (n.includes(s) || s.includes(n));
        });
    };
    add('Instituição', payload.brandName || payload.institutionName, sigc.nomeInstituicao, nameMatches, 'warning');

    if (payload.segment) add('Segmento', payload.segment, sigc.segmento, (a, b) => norm(a) === norm(b));

    // Resultado do validador x "Status Teste" preenchido no SIGC ("OK" / "Não OK").
    const sigcStatus = /^selecione$/i.test(String(sigc.statusTeste || '').trim()) ? '' : sigc.statusTeste;
    add('Status Teste', payload.testPassed ? 'OK (aprovado no validador)' : 'Não OK (reprovado no validador)', sigcStatus,
        (_, b) => (norm(b) === 'ok') === !!payload.testPassed);

    // Tipo da execução do log (Retest / Test) x "Grupo" do SIGC (Reteste, ...).
    const runTypeLabel = { Retest: 'Retest', Test: 'Test' }[payload.runType] || '';
    add('Grupo', runTypeLabel, sigc.grupo,
        (a, b) => (a === 'Retest') === norm(b).includes('retest'), 'warning');

    // Dispositivo do log (user-agent) x "Tipo Teste" do SIGC (App-IOS, App-Android, ...).
    const device = ['iOS', 'Android', 'Desktop'].includes(payload.device) ? payload.device : '';
    add('Tipo Teste', device, sigc.tipoTeste, (a, b) => {
        const t = norm(b);
        if (a === 'iOS') return t.includes('ios');
        if (a === 'Android') return t.includes('android');
        return !t.includes('ios') && !t.includes('android');
    }, 'warning');

    // Data de início da execução no log x "Data execução Teste" do SIGC (dd/mm/aaaa).
    const dateKey = value => (String(value ?? '').match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/) || []).slice(1)
        .map((part, i) => i === 2 ? part.slice(-2) : part.padStart(2, '0')).join('/');
    add('Data execução', payload.executionDate, sigc.dataExecucao,
        (a, b) => !!dateKey(a) && dateKey(a) === dateKey(b), 'warning');

    return checks;
}

// Campos que identificam o teste: divergência em qualquer um indica que o teste aberto no SIGC não é o executado no log.
const TEST_IDENTITY_FIELDS = ['Test ID no link', 'Test_ID', 'Teste principal'];

document.body.insertAdjacentHTML('beforeend', `
<div id="testMismatchModal" class="operational-modal test-mismatch-modal" role="alertdialog" aria-modal="true" aria-labelledby="testMismatchTitle" aria-hidden="true">
    <div class="operational-modal-card test-mismatch-card">
        <button type="button" class="operational-modal-close" data-mismatch-close aria-label="Fechar">${lucideIcon('x', 20)}</button>
        <div class="test-mismatch-head">
            <span class="test-mismatch-icon">${lucideIcon('x', 20)}</span>
            <div>
                <h2 id="testMismatchTitle">Teste divergente</h2>
                <p>O teste conferido no SIGC não é o mesmo que foi executado no log. Confira antes de seguir com o preenchimento.</p>
            </div>
        </div>
        <div id="testMismatchList"></div>
        <div class="test-mismatch-actions">
            <button type="button" class="btn-view-log" data-mismatch-close>Entendi</button>
        </div>
    </div>
</div>`);

const testMismatchModal = document.getElementById('testMismatchModal');
const testMismatchList = document.getElementById('testMismatchList');

// No "Conferir todos" as divergências se acumulam no mesmo pop-up até ele ser fechado.
function showTestMismatchAlert(payload, mismatches) {
    if (!testMismatchModal.classList.contains('active')) testMismatchList.innerHTML = '';
    testMismatchList.insertAdjacentHTML('beforeend', `
        <div class="test-mismatch-item">
            <div class="test-mismatch-file">${escapeHtml(payload.fileName || payload.testName || 'Teste')}${payload.sdTicket ? ` · SD ${escapeHtml(payload.sdTicket)}` : ''}</div>
            <table class="sigc-compare-table">
                <thead><tr><th>Campo</th><th>Executado (log)</th><th>Validado (SIGC)</th></tr></thead>
                <tbody>
                    ${mismatches.map(check => `
                        <tr class="sigc-error">
                            <td>${escapeHtml(check.label)}</td>
                            <td>${escapeHtml(check.logValue)}</td>
                            <td>${escapeHtml(check.sigcValue)}</td>
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>`);
    testMismatchModal.classList.add('active');
    testMismatchModal.setAttribute('aria-hidden', 'false');
    testMismatchModal.querySelector('.test-mismatch-actions button').focus();
}

function closeTestMismatchAlert() {
    testMismatchModal.classList.remove('active');
    testMismatchModal.setAttribute('aria-hidden', 'true');
}

testMismatchModal.addEventListener('click', event => {
    if (event.target === testMismatchModal || event.target.closest('[data-mismatch-close]')) closeTestMismatchAlert();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && testMismatchModal.classList.contains('active')) closeTestMismatchAlert();
});

// Tira a primeira linha quando ela é só saudação ("Prezados,", "Bom dia, prezados", "Olá!").
function stripGreeting(text) {
    const lines = String(text || '').trim().split('\n');
    const greeting = /^(ol[aá]|oi|bom dia|boa tarde|boa noite|prezad[oa]s?|car[oa]s?|senhor(es|as)?|pessoal|equipe|time)(\s+(senhor(es|as)?|colegas|equipe|time|pessoal|a todos|todos))?$/i;
    const parts = (lines[0] || '').split(/[,!.;:]/).map(part => part.trim()).filter(Boolean);
    if (parts.length && parts.every(part => greeting.test(part))) lines.shift();
    return lines.join('\n').trim();
}

// Só entram os links preenchidos; o texto muda para singular quando há uma evidência só.
function buildEvidenceReply(payload, fields) {
    const links = (fields.evidencias || []).filter(item => item.link);
    if (!links.length) return '';

    const single = links.length === 1;
    // Observações do pop-up entram só nos retestes (testes com SD), sem a saudação do QA: o texto já abre com "Olá,".
    const observations = payload.module === 'retestes' ? stripGreeting(fields.observacoes) : '';

    return [
        'Olá,',
        '',
        `${single ? 'Segue o link da evidência' : 'Seguem os links das evidências'} do teste${payload.sdTicket ? ` (SD ${payload.sdTicket})` : ''}:`,
        '',
        ...links.map((item, i) => `Evidência ${(item.nome.match(/\d+/) || [i + 1])[0].replace(/^0+(?=\d)/, '')}: ${item.link}`),
        '',
        ...(observations ? ['Observações:', observations, ''] : []),
        `${single ? 'A evidência está disponível' : 'As evidências estão disponíveis'} para conferência. Ficamos à disposição para qualquer dúvida.`
    ].join('\n');
}

function renderSigcResult(container, payload, result) {
    container.hidden = false;

    if (!result?.ok) {
        container.innerHTML = `
            <div class="validation-box ${result?.notFound ? 'warning' : 'error'}">
                <div><strong>Correlação SIGC:</strong> ${escapeHtml(result?.error || 'Falha desconhecida na consulta.')}</div>
            </div>`;
        return;
    }

    const checks = compareSigcFields(payload, result.fields);
    const identityMismatches = checks.filter(check => check.mismatch && TEST_IDENTITY_FIELDS.includes(check.label));
    if (identityMismatches.length) showTestMismatchAlert(payload, identityMismatches);
    const hasError = checks.some(check => check.status === 'error');
    const hasWarning = checks.some(check => check.status === 'warning');
    const overall = hasError ? 'error' : hasWarning ? 'warning' : 'success';
    const title = hasError
        ? 'Divergência entre o log e o SIGC'
        : hasWarning ? 'Correlação OK com observações' : 'Tudo OK: o teste no SIGC confere com o log';
    // Reteste validado segue para a resposta no Service Desk; Qualidade e Execução voltam ao SIGC.
    const sigcModule = result.page || payload.module;
    const isReteste = sigcModule === 'retestes';
    // Reteste com divergência fica bloqueado: sem texto para copiar e sem Service Desk até uma nova conferência sem erro.
    const serviceDeskBlocked = isReteste && hasError;
    const divergentLabels = checks.filter(check => check.status === 'error').map(check => check.label);
    // SD que o analista leva para o Service Desk: sempre o do SIGC, já validado contra o log.
    // O SD do log só serve para a validação; sem SD no SIGC, nada é copiado.
    const confirmedSd = checks.find(check => check.label === 'SD Ticket' && check.status === 'success')?.copyText || '';
    const goToSigcButton = `<button type="button" class="btn-view-log btn-sigc-focus" data-sigc-module="${sigcModule}">Ir para o SIGC</button>`;
    const nextStep = serviceDeskBlocked
        ? 'Depois de corrigir no SIGC, clique de novo em Ler Reteste (ou Conferir no SIGC) para liberar o Service Desk.'
        : hasError
            ? 'Revise as divergências antes de seguir com o preenchimento no SIGC.'
            : isReteste
                ? confirmedSd
                    ? `Copie o texto acima e responda o chamado no Service Desk. Ao clicar em Ir para o Service Desk, o SD ${confirmedSd} do SIGC já vai copiado para colar na busca.`
                    : 'Copie o texto acima e responda o chamado no Service Desk. O SIGC não informou o SD Ticket, então nenhum SD é copiado.'
                : 'O pop-up do teste ficou aberto no SIGC para você seguir com o preenchimento.';
    const nextStepButton = serviceDeskBlocked
        ? `${goToSigcButton}
                    <button type="button" class="btn-view-log" disabled title="Bloqueado até as divergências serem corrigidas no SIGC">${lucideIcon('lock', 16)} Ir para o Service Desk</button>`
        : isReteste
            ? confirmedSd
                ? `<a class="btn-view-log btn-service-desk" href="${SERVICE_DESK_URL}" target="_blank" rel="noopener noreferrer" data-copy-text="${escapeHtml(confirmedSd)}" title="Copia o SD ${escapeHtml(confirmedSd)} do SIGC e abre o Service Desk">${lucideIcon('external-link', 16)} Ir para o Service Desk</a>`
                : `<a class="btn-view-log" href="${SERVICE_DESK_URL}" target="_blank" rel="noopener noreferrer">${lucideIcon('external-link', 16)} Ir para o Service Desk</a>`
            : goToSigcButton;
    const blockedHtml = serviceDeskBlocked ? `
                <div class="sigc-blocked" role="alert">
                    ${lucideIcon('lock', 18)}
                    <div>
                        <strong>Validação bloqueada.</strong>
                        ${divergentLabels.length === 1 ? 'O campo' : 'Os campos'} <strong>${divergentLabels.map(escapeHtml).join(', ')}</strong>
                        ${divergentLabels.length === 1 ? 'diverge' : 'divergem'} entre o log e o SIGC. Verifique os dados destacados na tabela e corrija no SIGC
                        antes de responder o chamado: a resposta e o Service Desk ficam bloqueados até a próxima conferência sem divergência.
                    </div>
                </div>` : '';
    const icon = { success: lucideIcon('check', 16), error: lucideIcon('x', 16), warning: lucideIcon('triangle-alert', 16), neutral: lucideIcon('minus', 16) };

    const f = result.fields;
    const isGroup = payload.module === 'grupo';
    const extra = [
        f.nomeInstituicao && `Instituição: <strong>${escapeHtml(f.nomeInstituicao)}</strong>`,
        f.grupo && `Grupo: <strong>${escapeHtml(f.grupo)}</strong>`,
        f.tipoTeste && `Tipo: <strong>${escapeHtml(f.tipoTeste)}</strong>`,
        f.sla && `SLA: <strong>${escapeHtml(f.sla)}</strong>`,
        f.status && `Status: <strong>${escapeHtml(f.status)}</strong>`,
        f.resultado && `Resultado: <strong>${escapeHtml(f.resultado)}</strong>`,
        f.responsavel && `Responsável: <strong>${escapeHtml(f.responsavel)}</strong>`,
        result.rowsFound > 1 && `<span class="sigc-extra-note">${result.rowsFound} testes com este SD no SIGC; usado o de teste principal mais parecido.</span>`
    ].filter(Boolean).join(' · ');

    // Texto padrão com os links de evidência preenchidos no pop-up (1 a 3), para a resposta no Service Desk.
    const evidenceText = buildEvidenceReply({ ...payload, sdTicket: confirmedSd }, f);
    const evidenceHtml = serviceDeskBlocked ? '' : evidenceText ? `
                <div class="sigc-evidence">
                    <div class="sigc-evidence-head">
                        <strong>Resposta para o Service Desk</strong>
                        <button type="button" class="btn-view-log btn-sigc-copy" data-copy-text="${escapeHtml(evidenceText)}">Copiar texto para o Service Desk</button>
                    </div>
                    <pre class="sigc-evidence-text">${escapeHtml(evidenceText)}</pre>
                </div>` : `
                <div class="sigc-evidence validation-detail">
                    Nenhum link de evidência encontrado no pop-up.${f.evidenciasDiag ? ` [Diagnóstico: ${escapeHtml(f.evidenciasDiag)}]` : ` Atualize a extensão (${lucideIcon('rotate-cw', 16)} em chrome://extensions) e tente de novo.`}
                </div>`;

    container.innerHTML = `
        <div class="validation-box ${overall} sigc-result-box">
            <div class="sigc-result-body">
                <strong>Correlação SIGC ${{ grupo: 'Qualidade', execucao: 'Execução de Testes' }[result.page] || 'Retestes'}${isGroup ? ' (grupo)' : ''}:</strong> ${title}
                <table class="sigc-compare-table">
                    <thead><tr><th></th><th>Campo</th><th>Log (FVP)</th><th>SIGC</th></tr></thead>
                    <tbody>
                        ${checks.map(check => `
                            <tr class="sigc-${check.status}">
                                <td class="sigc-icon">${icon[check.status]}</td>
                                <td>${escapeHtml(check.label)}</td>
                                <td>${escapeHtml(check.logValue)}</td>
                                <td>${escapeHtml(check.sigcValue)}${check.copyText ? ` <button type="button" class="btn-view-log btn-sigc-copy" data-copy-text="${escapeHtml(check.copyText)}">Copiar</button>` : ''}</td>
                            </tr>`).join('')}
                    </tbody>
                </table>
                ${extra ? `<div class="validation-detail sigc-extra">${extra}</div>` : ''}
                ${blockedHtml}
                ${evidenceHtml}
                ${isGroup && f.campos?.length ? `
                    <details class="validation-detail sigc-extra">
                        <summary>Todos os campos lidos do pop-up (${f.campos.length})</summary>
                        ${f.campos.map(c => `<div>${escapeHtml(c.label)}: <strong>${escapeHtml(c.valor || '—')}</strong></div>`).join('')}
                    </details>` : ''}
                <div class="sigc-next-step">
                    <span>${nextStep}</span>
                    ${nextStepButton}
                </div>
            </div>
        </div>`;
}

// readOnly: só lê o pop-up já aberto no SIGC, sem pesquisar nem trocar de aba.
async function runSigcCheck(button, readOnly = false) {
    const id = button.dataset.sigcId;
    const payload = sigcPayloads[id];
    const container = document.getElementById(`sigc-result-${id}`);
    if (!payload || !container) return;

    if (!isSigcExtensionReady()) {
        container.hidden = false;
        container.innerHTML = `
            <div class="validation-box warning">
                <div><strong>Correlação SIGC:</strong> a extensão "QA Analytics - Correlação SIGC" não está instalada ou ativa neste navegador. Veja as instruções em <code>extensao-sigc/LEIAME.md</code>.</div>
            </div>`;
        return;
    }

    button.disabled = true;
    const originalLabel = button.innerHTML;
    button.textContent = readOnly ? 'Lendo pop-up...' : 'Consultando SIGC...';
    container.hidden = false;
    const page = button.dataset.sigcPage;

    // Log com vários SDs: tenta cada um, na ordem do log, até o SIGC reconhecer o teste.
    const candidates = payload.module === 'retestes' && payload.sdTickets?.length ? payload.sdTickets : [payload.sdTicket];
    let result;
    let attempt = payload;
    for (let i = 0; i < candidates.length; i++) {
        attempt = { ...payload, sdTicket: candidates[i] };
        const testLabel = attempt.sdTicket ? `do SD ${escapeHtml(attempt.sdTicket)}` : 'do teste de grupo';
        const progress = candidates.length > 1 ? ` (${i + 1} de ${candidates.length} SDs do log)` : '';
        container.innerHTML = readOnly
            ? `<div class="resolution-hint">Lendo o pop-up ${testLabel} aberto no SIGC ${SIGC_READ_PAGES[page] || ''}${progress}...</div>`
            : `<div class="resolution-hint">Buscando SD ${escapeHtml(attempt.sdTicket)} no SIGC Retestes${progress}...</div>`;
        result = await requestSigcCheck(readOnly ? { ...attempt, readOnly: true, page } : attempt);
        // Na leitura, o pop-up aberto pode ser de outro SD do log; na busca, só tenta o próximo se não achou.
        if (result?.ok || !(readOnly || result?.notFound)) break;
    }
    if (!result?.ok && candidates.length > 1) {
        result = { ...result, error: `${result?.error || 'Falha desconhecida na consulta.'} SDs do log procurados: ${candidates.join(', ')}.` };
    }
    renderSigcResult(container, attempt, result);

    button.disabled = false;
    button.innerHTML = originalLabel;
}

document.getElementById('resultsContainer')?.addEventListener('click', event => {
    const button = event.target.closest('.btn-sigc-check');
    if (button && !button.disabled) runSigcCheck(button);
    const readButton = event.target.closest('.btn-sigc-read');
    if (readButton && !readButton.disabled) runSigcCheck(readButton, true);
    const focusButton = event.target.closest('.btn-sigc-focus');
    if (focusButton) {
        window.postMessage({ source: 'qa-validator', type: 'SIGC_FOCUS', module: focusButton.dataset.sigcModule }, '*');
    }
    const copyButton = event.target.closest('.btn-sigc-copy');
    if (copyButton) copySigcText(copyButton);
    // Ir para o Service Desk: copia o SD confirmado antes de abrir a página, para o analista só colar.
    const serviceDeskLink = event.target.closest('.btn-service-desk');
    if (serviceDeskLink) {
        event.preventDefault();
        copySigcText(serviceDeskLink, `SD ${serviceDeskLink.dataset.copyText} copiado`)
            .finally(() => window.open(serviceDeskLink.href, '_blank', 'noopener,noreferrer'));
    }
});

// Copia o link (ou todos os links) de evidência; sem acesso ao clipboard, usa um campo temporário.
async function copySigcText(button, doneLabel = 'Copiado!') {
    const text = button.dataset.copyText || '';
    try {
        await navigator.clipboard.writeText(text);
    } catch (_) {
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
    }
    const label = button.innerHTML;
    button.textContent = doneLabel;
    setTimeout(() => { button.innerHTML = label; }, 1500);
}

document.getElementById('sigcCheckAllBtn')?.addEventListener('click', async event => {
    const allButton = event.currentTarget;
    const buttons = [...document.querySelectorAll('#resultsContainer .btn-sigc-check')]
        .filter(button => button.offsetParent !== null);
    if (!buttons.length) return;

    allButton.disabled = true;
    for (let i = 0; i < buttons.length; i++) {
        allButton.textContent = `Conferindo ${i + 1} de ${buttons.length}...`;
        await runSigcCheck(buttons[i]);
        if (!isSigcExtensionReady()) break;
    }
    allButton.disabled = false;
    allButton.textContent = 'Conferir todos no SIGC';
});

// -------------------------------------------------------------
// DASHBOARD EM LOTE: NOKS DE STATE E SESSAO DESLOGADA
// -------------------------------------------------------------
const stateDashboardData = {
    processed: 0,
    parseErrors: 0,
    executors: new Map(),
    occurrences: []
};

const stateDropZone = document.getElementById('stateDropZone');
const stateFileInput = document.getElementById('stateFileInput');
const stateUploadBtn = document.getElementById('stateUploadBtn');
const stateProcessingStatus = document.getElementById('stateProcessingStatus');
const stateProgressBar = document.getElementById('stateProgressBar');
const stateProgressText = document.getElementById('stateProgressText');
const stateExecutorFilter = document.getElementById('stateExecutorFilter');
let stateDashboardProcessing = false;

function normalizedMissingValue(value) {
    return !value || /^n(?:a|ã)o (?:encontrado|identificado)$/i.test(String(value).trim());
}

function extractExecutorName(htmlString) {
    const decoded = decodeHtmlEntities(htmlString);
    const labels = [
        'Executor', 'Executor Name', 'ExecutorName', 'executedBy',
        'Executed By', 'Execution User', 'executionUser', 'username'
    ];

    for (const label of labels) {
        const safeLabel = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const tableMatch = decoded.match(new RegExp(
            `<(?:td|th)[^>]*>\\s*${safeLabel}\\s*<\\/(?:td|th)>[\\s\\S]{0,500}?<(?:pre|span)[^>]*>\\s*([^<]{1,160})`,
            'i'
        ));
        if (tableMatch && tableMatch[1].trim()) return stripHtmlTags(tableMatch[1]);

        const jsonMatch = decoded.match(new RegExp(
            `["']?${safeLabel}["']?\\s*[:=]\\s*(?:"([^"]{1,160})"|'([^']{1,160})')`,
            'i'
        ));
        if (jsonMatch) return stripHtmlTags(jsonMatch[1] || jsonMatch[2]);
    }

    return 'Executor não identificado';
}

function classifyOperationalNok(htmlString, resultados, metadata, fileName) {
    const summaries = resultados
        .filter(item => item.summary && !item.sucesso)
        .map(item => stripHtmlTags(item.summary));
    const logItems = extractLogItems(htmlString);
    const errorItems = logItems
        .filter(isErrorLogItem)
        .map(item => stripHtmlTags(`${item.message} ${item.details.map(detail => `${detail.key}: ${detail.value}`).join(' ')}`));
    const candidates = [...new Set([...summaries, ...errorItems].filter(Boolean))];
    const combined = candidates.join(' \n ');

    const logoutPattern = /(?:user|usu[aá]rio|session|sess[aã]o).{0,80}(?:logged[\s_-]*out|log(?:ged)?[\s_-]*off|deslogad[oa]|not[\s_-]*logged|n[aã]o\s+(?:est[aá]\s+)?logad[oa]|sess[aã]o\s+(?:expirada|encerrada)|unauthenticated)|(?:logged[\s_-]*out|deslogad[oa]).{0,80}(?:user|usu[aá]rio|session|sess[aã]o)/i;
    const statePattern = /(?:invalid|incorrect|wrong|missing|mismatch|unexpected|expired|ausente|inv[aá]lid[oa]|incorret[oa]|divergente|expirad[oa]|n[aã]o\s+(?:confere|corresponde|encontrad[oa]))[\s_-]*(?:oauth[\s_-]*)?state\b|\b(?:oauth[\s_-]*)?state\b.{0,120}(?:invalid|incorrect|wrong|missing|mismatch|unexpected|expired|does\s+not\s+match|doesn't\s+match|failed\s+(?:the\s+)?validation|ausente|inv[aá]lid[oa]|incorret[oa]|divergente|expirad[oa]|n[aã]o\s+(?:confere|corresponde|encontrad[oa]))/i;
    const rules = [
        {
            category: 'Usuário ou sessão deslogada', level: 'confirmed', kind: 'logout',
            pattern: logoutPattern
        },
        {
            category: 'Parâmetro state ausente ou inválido', level: 'confirmed', kind: 'state',
            pattern: statePattern
        },
        {
            category: 'Parâmetros do plano inválidos', level: 'confirmed', kind: 'parameter',
            pattern: /(?:invalid|incorrect|missing|wrong|inv[aá]lid[oa]|incorret[oa]|ausente).{0,80}(?:test\s*parameter|plan\s*parameter|alias|org\s*id|authori[sz]ation\s*server\s*id|brazil\s*cpf|brazil\s*cnpj|debtor\s*account|creditor\s*account)|(?:alias|org\s*id|authori[sz]ation\s*server\s*id|brazil\s*cpf|brazil\s*cnpj|debtor\s*account|creditor\s*account).{0,80}(?:invalid|incorrect|missing|wrong|inv[aá]lid[oa]|incorret[oa]|ausente)/i
        },
        {
            category: 'Saldo insuficiente', level: 'confirmed', kind: 'balance',
            pattern: /insufficient[\s_-]*(?:funds|balance)|saldo\s+insuficiente|sem\s+saldo|not\s+enough\s+(?:funds|balance)/i
        },
        {
            category: 'Interrupção manual da execução', level: 'confirmed', kind: 'interruption',
            pattern: /requested\s+to\s+stop|stopped\s+by\s+(?:the\s+)?user|manual(?:ly)?\s+(?:stopped|interrupted)|interrompid[oa]\s+manualmente|bot[aã]o\s+stop/i
        },
        {
            category: 'Evidência obrigatória ausente', level: 'confirmed', kind: 'evidence',
            pattern: /(?:missing|absent|ausente|n[aã]o\s+anexad[oa]).{0,60}(?:evidence|attachment|screenshot|log|evid[eê]ncia|anexo|print)|(?:evidence|attachment|screenshot|evid[eê]ncia|anexo|print).{0,60}(?:missing|absent|ausente|n[aã]o\s+anexad[oa])/i
        },
        {
            category: 'Configuração do Diretório ou endpoint', level: 'confirmed', kind: 'configuration',
            pattern: /consents?\s+api.{0,100}(?:uri|url).{0,40}(?:not\s+provided|missing|ausente)|(?:uri|url).{0,60}consents?\s+api.{0,60}(?:not\s+provided|missing|ausente)|(?:endpoint|api).{0,60}(?:not\s+registered|n[aã]o\s+cadastrad[oa]).{0,40}(?:directory|diret[oó]rio)/i
        },
        {
            category: 'Client de execução futura removido', level: 'confirmed', kind: 'client',
            pattern: /client.{0,80}(?:deleted|removed|modified|exclu[ií]d[oa]|removid[oa]|alterad[oa]).{0,100}(?:scheduled|long[\s_-]*duration|future|agendad[oa]|longa\s+dura[cç][aã]o)|(?:scheduled|long[\s_-]*duration|future|agendad[oa]|longa\s+dura[cç][aã]o).{0,100}client.{0,80}(?:deleted|removed|modified|exclu[ií]d[oa]|removid[oa]|alterad[oa])/i
        },
        {
            category: 'Massa, conta, produto ou limite inadequado', level: 'probable', kind: 'test-data',
            pattern: /(?:account|conta|product|produto|limit|limite|al[cç]ada|test\s*data|massa).{0,100}(?:not\s+eligible|not\s+supported|unavailable|incorrect|invalid|incompat[ií]vel|indispon[ií]vel|incorret[oa]|inv[aá]lid[oa]|sem\s+acesso)/i
        },
        {
            category: 'Execução fora da janela esperada', level: 'probable', kind: 'execution-window',
            pattern: /(?:outside|out\s+of).{0,50}(?:execution|business|scheduled).{0,30}(?:window|time)|fora.{0,30}(?:janela|hor[aá]rio).{0,40}(?:execu[cç][aã]o|agendad[oa])|(?:too\s+early|too\s+late).{0,60}(?:scheduled|payment|execution)/i
        },
        {
            category: 'Execução interrompida sem causa manual comprovada', level: 'probable', kind: 'interruption',
            pattern: /test\s+was\s+interrupted\s+before\s+it\s+could\s+complete|status\s*[:=]\s*interrupted|result\s*[:=]\s*interrupted/i
        },
        {
            category: 'Sessão da FVP expirada', level: 'external', kind: 'fvp-session',
            pattern: /failed\s+to\s+fetch|fvp.{0,60}(?:session|sess[aã]o).{0,40}(?:timeout|expired|expirad[oa])/i
        },
        {
            category: 'Falha externa do Diretório', level: 'external', kind: 'directory',
            pattern: /(?:directory|diret[oó]rio).{0,120}(?:50\d|internal\s+server\s+error|service\s+unavailable|gateway\s+timeout)|(?:50\d|internal\s+server\s+error|service\s+unavailable|gateway\s+timeout).{0,120}(?:directory|diret[oó]rio)/i
        }
    ];

    const occurrences = [];
    rules.forEach(rule => {
        const message = candidates.find(candidate => rule.pattern.test(candidate));
        if (message) occurrences.push({ ...rule, message });
    });
    if (occurrences.some(item => item.category === 'Interrupção manual da execução')) {
        const genericInterruptionIndex = occurrences.findIndex(item =>
            item.category === 'Execução interrompida sem causa manual comprovada'
        );
        if (genericInterruptionIndex >= 0) occurrences.splice(genericInterruptionIndex, 1);
    }

    const declaredSegment = detectTestSegment(`${fileName} ${metadata?.testName || ''}`, metadata?.alias);
    const actualCnpj = metadata?.cnpj && !normalizedMissingValue(metadata.cnpj);
    if (declaredSegment.hasConflict) {
        occurrences.push({
            category: 'Segmento PF/PJ conflitante no plano',
            level: 'probable',
            kind: 'segment',
            message: 'O nome, alias ou identificação do teste contém evidências simultâneas de PF e PJ.'
        });
    }
    if (declaredSegment.isPF && actualCnpj) {
        occurrences.push({
            category: 'Possível divergência de segmento PF/PJ',
            level: 'probable',
            kind: 'segment',
            message: `Execução identificada como PF, mas o log contém BrazilCnpj/CNPJ (${metadata.cnpj}). Validar se a massa ou o plano utilizado era PJ.`
        });
    }
    if (declaredSegment.isPJ && !actualCnpj) {
        occurrences.push({
            category: 'Parâmetro PJ possivelmente ausente',
            level: 'probable',
            kind: 'segment',
            message: 'Execução identificada como PJ sem BrazilCnpj/CNPJ claramente extraído do log.'
        });
    }

    if (!occurrences.length) {
        occurrences.push({
            category: 'Possível falha funcional da instituição',
            level: 'functional',
            kind: 'functional',
            message: truncateText(summaries[0] || combined || 'NOK sem causa operacional reconhecida.', 420)
        });
    }

    return {
        occurrences,
        hasStateError: occurrences.some(item => item.kind === 'state'),
        hasLoggedOutError: occurrences.some(item => item.kind === 'logout'),
        hasConfirmed: occurrences.some(item => item.level === 'confirmed'),
        hasProbable: occurrences.some(item => item.level === 'probable'),
        hasOperational: occurrences.some(item => item.level === 'confirmed' || item.level === 'probable')
    };
}

function getExecutorStats(executor) {
    if (!stateDashboardData.executors.has(executor)) {
        stateDashboardData.executors.set(executor, {
            executor, processed: 0, operationalNoks: 0, confirmed: 0, probable: 0,
            external: 0, functional: 0, stateErrors: 0, loggedOutErrors: 0
        });
    }
    return stateDashboardData.executors.get(executor);
}

function renderStateDashboard() {
    const executorRows = [...stateDashboardData.executors.values()];
    const totalState = executorRows.reduce((sum, item) => sum + item.stateErrors, 0);
    const totalLoggedOut = executorRows.reduce((sum, item) => sum + item.loggedOutErrors, 0);
    const totalConfirmed = executorRows.reduce((sum, item) => sum + item.confirmed, 0);
    const totalProbable = executorRows.reduce((sum, item) => sum + item.probable, 0);
    const totalExternal = executorRows.reduce((sum, item) => sum + item.external, 0);
    const totalOperational = executorRows.reduce((sum, item) => sum + item.operationalNoks, 0);
    const rate = stateDashboardData.processed ? totalOperational / stateDashboardData.processed * 100 : 0;

    document.getElementById('stateTotalProcessed').textContent = stateDashboardData.processed;
    document.getElementById('stateConfirmedCount').textContent = totalConfirmed;
    document.getElementById('stateProbableCount').textContent = totalProbable;
    document.getElementById('stateErrorCount').textContent = `${totalState} / ${totalLoggedOut}`;
    document.getElementById('stateExternalCount').textContent = totalExternal;
    document.getElementById('stateErrorRate').textContent = `${rate.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;

    const filter = (stateExecutorFilter?.value || '').trim().toLocaleLowerCase('pt-BR');
    const visibleRows = executorRows
        .filter(item => item.executor.toLocaleLowerCase('pt-BR').includes(filter))
        .sort((a, b) => b.operationalNoks - a.operationalNoks || a.executor.localeCompare(b.executor, 'pt-BR'));

    document.getElementById('stateExecutorTableBody').innerHTML = visibleRows.length
        ? visibleRows.map(item => {
            const average = item.operationalNoks ? (item.confirmed + item.probable) / item.operationalNoks : 0;
            const executorRate = item.processed ? item.operationalNoks / item.processed * 100 : 0;
            return `<tr>
                <td><strong>${escapeHtml(item.executor)}</strong></td>
                <td>${item.processed}</td>
                <td>${item.operationalNoks}</td>
                <td>${item.confirmed}</td>
                <td>${item.probable}</td>
                <td>${item.stateErrors}</td>
                <td>${item.loggedOutErrors}</td>
                <td>${average.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>${executorRate.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</td>
            </tr>`;
        }).join('')
        : '<tr><td colspan="9" class="state-empty-cell">Nenhum executor encontrado.</td></tr>';

    const recentOccurrences = stateDashboardData.occurrences.slice(-500).reverse();
    document.getElementById('stateOccurrenceTableBody').innerHTML = recentOccurrences.length
        ? recentOccurrences.map(item => `<tr>
            <td><strong>${escapeHtml(item.fileName)}</strong>${item.testName ? `<br><small>${escapeHtml(item.testName)}</small>` : ''}</td>
            <td>${escapeHtml(item.executor)}</td>
            <td><span class="state-type-badge ${item.level}">${escapeHtml(item.levelLabel)}</span></td>
            <td>${escapeHtml(item.category)}</td>
            <td>${escapeHtml(item.summary)}</td>
        </tr>`).join('')
        : '<tr><td colspan="5" class="state-empty-cell">Nenhuma ocorrência relevante encontrada.</td></tr>';
}

async function processStateDashboardFiles(fileList) {
    const files = [...fileList].filter(file => file.name.toLowerCase().endsWith('.zip'));
    if (!files.length || stateDashboardProcessing) return;

    stateDashboardProcessing = true;
    stateProcessingStatus.hidden = false;
    stateUploadBtn.disabled = true;

    for (let index = 0; index < files.length; index++) {
        const file = files[index];
        const percent = Math.round(index / files.length * 100);
        stateProgressBar.style.width = `${percent}%`;
        stateProgressText.textContent = `Processando ${index + 1} de ${files.length}: ${file.name}`;

        try {
            const zip = await JSZip.loadAsync(file);
            const htmlFileName = Object.keys(zip.files).find(name =>
                name.toLowerCase().endsWith('.html') && !name.includes('__MACOSX')
            );
            if (!htmlFileName) throw new Error('HTML principal não encontrado');

            const htmlContent = await zip.file(htmlFileName).async('string');
            const analysis = analyzeFvpLogs(htmlContent);
            const executor = extractExecutorName(htmlContent);
            const executorStats = getExecutorStats(executor);
            const isEmptyLog = stripHtmlTags(htmlContent).length < 80;
            const isNok = isEmptyLog || !analysis.resultados[0]?.sucesso;

            stateDashboardData.processed++;
            executorStats.processed++;

            if (isNok) {
                const classification = isEmptyLog
                    ? {
                        hasOperational: true,
                        hasStateError: false,
                        hasLoggedOutError: false,
                        occurrences: [{
                            category: 'Log vazio ou evidência coletada fora do prazo',
                            level: 'confirmed',
                            kind: 'evidence',
                            message: 'O HTML exportado não contém conteúdo suficiente para auditar a execução.'
                        }]
                    }
                    : classifyOperationalNok(
                        htmlContent,
                        analysis.resultados,
                        analysis.metadata,
                        file.name
                    );
                if (classification.hasOperational) executorStats.operationalNoks++;
                if (classification.hasStateError) executorStats.stateErrors++;
                if (classification.hasLoggedOutError) executorStats.loggedOutErrors++;

                const levelLabels = {
                    confirmed: 'Operacional confirmado',
                    probable: 'Operacional provável',
                    external: 'Técnico / externo',
                    functional: 'Possível funcional'
                };

                classification.occurrences.forEach(occurrence => {
                    if (occurrence.level === 'confirmed') executorStats.confirmed++;
                    else if (occurrence.level === 'probable') executorStats.probable++;
                    else if (occurrence.level === 'external') executorStats.external++;
                    else executorStats.functional++;

                    stateDashboardData.occurrences.push({
                        fileName: file.name,
                        testName: normalizedMissingValue(analysis.metadata.testName) ? '' : analysis.metadata.testName,
                        executor,
                        level: occurrence.level,
                        levelLabel: levelLabels[occurrence.level],
                        category: occurrence.category,
                        summary: truncateText(occurrence.message, 420)
                    });
                });
            }
        } catch (error) {
            stateDashboardData.parseErrors++;
            console.error(`Falha no dashboard de state (${file.name}):`, error);
        }

        if ((index + 1) % 20 === 0) {
            renderStateDashboard();
            await new Promise(resolve => setTimeout(resolve, 0));
        }
    }

    stateProgressBar.style.width = '100%';
    stateProgressText.textContent = `${files.length} arquivo(s) concluído(s)${stateDashboardData.parseErrors ? ` — ${stateDashboardData.parseErrors} com erro de leitura` : ''}.`;
    stateUploadBtn.disabled = false;
    stateDashboardProcessing = false;
    stateFileInput.value = '';
    renderStateDashboard();
}

stateUploadBtn?.addEventListener('click', () => stateFileInput.click());
stateFileInput?.addEventListener('change', event => processStateDashboardFiles(event.target.files));
stateExecutorFilter?.addEventListener('input', renderStateDashboard);

if (stateDropZone) {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(name => {
        stateDropZone.addEventListener(name, event => {
            event.preventDefault();
            event.stopPropagation();
        });
    });
    ['dragenter', 'dragover'].forEach(name => stateDropZone.addEventListener(name, () => stateDropZone.classList.add('drag-active')));
    ['dragleave', 'drop'].forEach(name => stateDropZone.addEventListener(name, () => stateDropZone.classList.remove('drag-active')));
    stateDropZone.addEventListener('drop', event => processStateDashboardFiles(event.dataTransfer.files));
}

document.getElementById('clearStateDashboardBtn')?.addEventListener('click', () => {
    if (stateDashboardProcessing) return;
    stateDashboardData.processed = 0;
    stateDashboardData.parseErrors = 0;
    stateDashboardData.executors.clear();
    stateDashboardData.occurrences.length = 0;
    stateProcessingStatus.hidden = true;
    stateProgressBar.style.width = '0';
    renderStateDashboard();
});
