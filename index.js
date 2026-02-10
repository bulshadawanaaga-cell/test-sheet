let students = [];

function addStudent() {
    const nameInput = document.getElementById('student-name');
    const name = nameInput.value.trim();

    if (name === "") return;

    const student = {
        id: Date.now(),
        name: name,
        status: 'none' // 'present', 'absent', ama 'none'
    };

    students.push(student);
    nameInput.value = "";
    render();
}

function setStatus(id, status) {
    const student = students.find(s => s.id === id);
    student.status = status;
    render();
}

function render() {
    const list = document.getElementById('student-list');
    list.innerHTML = "";

    let present = 0;
    let absent = 0;

    students.forEach(s => {
        if (s.status === 'present') present++;
        if (s.status === 'absent') absent++;

        const card = document.createElement('div');
        card.className = `student-card ${s.status === 'present' ? 'is-present' : ''} ${s.status === 'absent' ? 'is-absent' : ''}`;
        
        card.innerHTML = `
            <span>${s.name}</span>
            <div class="btn-group">
                <button class="btn-present" onclick="setStatus(${s.id}, 'present')">P</button>
                <button class="btn-absent" onclick="setStatus(${s.id}, 'absent')">A</button>
            </div>
        `;
        list.appendChild(card);
    });

    document.getElementById('total-students').innerText = students.length;
    document.getElementById('present-count').innerText = present;
    document.getElementById('absent-count').innerText = absent;
}