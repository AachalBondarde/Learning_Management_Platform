let currentAssignment = null;
let assignmentState = { current: 0, score: 0, submitted: false };

function initAssignment() {
    const urlParams = new URLSearchParams(window.location.search);
    const assignmentId = parseInt(urlParams.get('id'));

    if (!assignmentId) {
        window.location.href = '/dashboard.html';
        return;
    }

    const user = getUserFromCookie();
    if (!user) {
        window.location.href = '/login.html';
        return;
    }

    currentAssignment = getAssignments().find(a => a.id === assignmentId);
    if (!currentAssignment) {
        window.location.href = '/dashboard.html';
        return;
    }

    renderAssignmentHeader();
    renderQuestion();
}

function renderAssignmentHeader() {
    document.getElementById('assignmentTitle').textContent = currentAssignment.title;
    document.getElementById('assignmentDue').textContent = `Due: ${currentAssignment.dueDate}`;
    document.getElementById('assignmentStatus').textContent = currentAssignment.status;
}

function renderQuestion() {
    if (assignmentState.submitted) {
        showResult();
        return;
    }

    const question = currentAssignment.questions[assignmentState.current];
    document.getElementById('questionNumber').textContent = `Question ${assignmentState.current + 1} of ${currentAssignment.questions.length}`;
    document.getElementById('scoreDisplay').textContent = `${assignmentState.score}/${currentAssignment.questions.length}`;
    document.getElementById('questionText').textContent = question.q;

    const progressPercent = Math.round(((assignmentState.current + 1) / currentAssignment.questions.length) * 100);
    document.getElementById('assignmentProgressFill').style.width = `${progressPercent}%`;

    document.getElementById('optionsList').innerHTML = question.options.map((option, index) => `
        <div class="quiz-option" onclick="handleAnswer(${index})" style="cursor: pointer;">
            ${option}
        </div>
    `).join('');
}

function handleAnswer(index) {
    const question = currentAssignment.questions[assignmentState.current];
    if (index === question.correct) {
        assignmentState.score++;
    }

    assignmentState.current++;
    if (assignmentState.current < currentAssignment.questions.length) {
        renderQuestion();
    } else {
        assignmentState.submitted = true;
        currentAssignment.status = 'Submitted';
        renderQuestion();
    }
}

function showResult() {
    document.getElementById('optionsList').parentElement.parentElement.classList.add('hidden');
    document.getElementById('resultContainer').classList.remove('hidden');
    document.getElementById('finalScore').textContent = `${assignmentState.score}/${currentAssignment.questions.length}`;
}

initAssignment();
