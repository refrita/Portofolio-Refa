document.addEventListener('alpine:init', () => {
    Alpine.store('layout', {
        sidebarOpen: window.innerWidth > 1024,
        darkMode: localStorage.getItem('darkMode') === 'true',
        
        init() {
            if (this.darkMode) document.documentElement.classList.add('dark');
        },

        toggleDark() {
            this.darkMode = !this.darkMode;
            localStorage.setItem('darkMode', this.darkMode);
            if(this.darkMode) document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
        },

        toggleSidebar() {
            this.sidebarOpen = !this.sidebarOpen;
        }
    });
});

// Fungsi pembantu untuk highlight menu yang aktif
function checkActive(name) {
    const path = window.location.pathname;
    if (name === 'home') return path.endsWith('index.html') || path.endsWith('/');
    return path.includes(name);
}