export function saveData() {
    const data = {};
    const inputs = document.querySelectorAll('.container input, .container textarea');

    inputs.forEach(input => {
        if (input.id) {
            data[input.id] = input.value;
        }
    });

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const standName = document.getElementById('stand-name').value.trim() || 'Stand_Chaos_V3';
    const fileName = standName.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_v3.json';

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();

    URL.revokeObjectURL(url);
}

export function loadData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);

            for (const id in data) {
                const element = document.getElementById(id);
                if (element) {
                    element.value = data[id];
                }
            }
            alert('Sincronia realizada! Ficha Chaos carregada com sucesso.');
        } catch (error) {
            alert('Falha na decodificação do arquivo JSON.');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}