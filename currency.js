fetch('currencies.json')
    .then(response => response.json())
    .then(data => {
        const list = document.getElementById('currencies');
        for (const currency of data) {
            list.innerHTML += `
                <article class="card">
                    <p class="symbol">${currency.symbol}</p>
                    <h2>${currency.name}</h2>
                    <p>Код: ${currency.code}</p>
                    <p>${currency.country}</p>
                </article>`;
        }
    })
    .catch(() => {
        document.getElementById('currencies').textContent = 'Не удалось загрузить данные.';
    });
