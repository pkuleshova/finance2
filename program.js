fetch('program.json')
    .then(response => response.json())
    .then(data => {
        document.getElementById('program-name').textContent = data.name;
        document.getElementById('program-description').textContent = data.description;
        document.getElementById('program-link').href = data.url;
        const list = document.getElementById('people');
        for (const person of data.people) {
            let links = '';
            for (const link of person.links) {
                links += `<p><a href="${link.url}">${link.text}</a></p>`;
            }
            list.innerHTML += `
                <article class="card">
                    <h2>${person.role}</h2>
                    <img src="${person.photo}" alt="Фото: ${person.name}">
                    <p><strong>${person.name}</strong></p>
                    <p><a href="mailto:${person.email}">${person.email}</a></p>
                    ${links}
                </article>`;
        }
    })
    .catch(() => {
        document.getElementById('people').textContent = 'Не удалось загрузить данные.';
    });
