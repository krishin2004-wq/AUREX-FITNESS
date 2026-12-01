/**
 * FitCore AI Pro - Body Tracking & Progress Note Journal
 * Logs daily/weekly weight, waist, energy levels, and bodily change notes to localStorage.
 */

const BodyTracker = {
    STORAGE_KEY: 'fitcore_body_logs_v1',

    getLogs() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            if (data) return JSON.parse(data);
        } catch (e) {
            console.error(e);
        }
        // Default initial sample entries if none exists
        return [
            {
                id: Date.now() - 86400000 * 7,
                date: new Date(Date.now() - 86400000 * 7).toISOString().split('T')[0],
                weight: 71.2,
                waist: 32.5,
                energy: '⚡⚡⚡⚡',
                notes: 'Started structured push/pull routine. Digestion smooth with oats & chicken.'
            },
            {
                id: Date.now(),
                date: new Date().toISOString().split('T')[0],
                weight: 72.0,
                waist: 32.0,
                energy: '⚡⚡⚡⚡⚡',
                notes: 'Good pump in chest & triceps. Energy levels high, sleep quality improved to 8 hours.'
            }
        ];
    },

    saveLogs(logs) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(logs));
        } catch (e) {
            console.error(e);
        }
    },

    addEntry(entry) {
        const logs = this.getLogs();
        logs.unshift(entry); // add to top
        this.saveLogs(logs);
    },

    deleteEntry(id) {
        let logs = this.getLogs();
        logs = logs.filter(l => l.id !== id);
        this.saveLogs(logs);
    },

    render(containerId, lang = 'en') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const isML = lang === 'ml';
        const logs = this.getLogs();

        if (logs.length === 0) {
            container.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 20px;">
                        ${isML ? "ഇതുവരെ വിവരങ്ങൾ രേഖപ്പെടുത്തിയിട്ടില്ല. മുകളിൽ നൽകിയിരിക്കുന്ന ഫോമിലൂടെ ആദ്യ എൻട്രി നൽകുക." : "No body tracking logs recorded yet. Add your first entry above."}
                    </td>
                </tr>
            `;
            return;
        }

        container.innerHTML = logs.map((log, index) => {
            let deltaWeight = '';
            if (index < logs.length - 1) {
                const diff = (log.weight - logs[index + 1].weight).toFixed(1);
                const sign = diff > 0 ? `+${diff}` : diff;
                const color = diff > 0 ? 'var(--primary)' : 'var(--accent-orange)';
                deltaWeight = `<small style="color: ${color}; font-weight: 700; margin-left: 4px;">(${sign} kg)</small>`;
            }

            return `
                <tr>
                    <td style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--text-muted);">${log.date}</td>
                    <td><strong>${log.weight} kg</strong> ${deltaWeight}</td>
                    <td>${log.waist ? log.waist + ' in' : '-'}</td>
                    <td><span style="color: var(--accent-orange);">${log.energy || '⚡⚡⚡'}</span></td>
                    <td style="max-width: 320px; line-height: 1.4;">${log.notes || '-'}</td>
                    <td style="text-align: right;">
                        <button type="button" class="btn-delete-row" data-id="${log.id}" title="${isML ? 'ഡിലീറ്റ് ചെയ്യുക' : 'Delete'}">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');

        // Attach delete listeners
        container.querySelectorAll('.btn-delete-row').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = Number(btn.getAttribute('data-id'));
                this.deleteEntry(id);
                this.render(containerId, lang);
            });
        });
    }
};

window.BodyTracker = BodyTracker;
