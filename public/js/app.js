document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname === '/dashboard.html' || window.location.pathname === '/dashboard') {
        initDashboard();
    }
});

let currentQuizzes = [];
let activeQuiz = null;
let quizState = { current: 0, score: 0 };
let currentCourses = [];
let activeCourse = null;
let currentAssignments = [];

function initDashboard() {
    loadUserData();
    loadCourses();
    loadQuizzes();
    setupNavigation();
    loadAssignments();
    const submittedAssignments = currentAssignments.filter(a => a.status === 'Submitted').length;
    const totalAssignments = currentAssignments.length;
    const weeklyProgress = totalAssignments > 0 ? Math.round((submittedAssignments / totalAssignments) * 100) : 0;
    updateWeeklyProgress(weeklyProgress);
    setupProfile();
}

function loadUserData() {
    const user = getUserFromCookie();
    if (!user) {
        window.location.href = '/login.html';
        return;
    }

    const nameElements = ['userName', 'welcomeName'];
    nameElements.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = user.name;
    });

    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    if (profileName) profileName.value = user.name;
    if (profileEmail) profileEmail.value = user.email;
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.sidebar-link');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.id.replace('nav-', 'section-');
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            sections.forEach(section => {
                section.id === targetId ? section.classList.remove('hidden') : section.classList.add('hidden');
            });
        });
    });
}

function loadCourses() {
    const courseGrid = document.getElementById('courseGrid');
    const continueGrid = document.getElementById('continueGrid');
    if (!courseGrid) return;

    currentCourses = getCourses();
    const completedCount = currentCourses.filter(course => course.progress === 100).length;
    const inProgressCount = currentCourses.filter(course => course.progress > 0 && course.progress < 100).length;

    const statCompleted = document.getElementById('stat-completed');
    const statProgress = document.getElementById('stat-progress');
    if (statCompleted) statCompleted.textContent = completedCount;
    if (statProgress) statProgress.textContent = inProgressCount;

    const courseHTML = currentCourses.map(course => `
        <div class="glass-card course-card animate-up">
            <div class="course-img-wrap">
                <img src="${course.image}" alt="${course.title}" class="course-img">
                <div class="course-badge">${course.progress > 0 ? (course.progress === 100 ? 'Completed' : 'In Progress') : 'New'}</div>
            </div>
            <div class="course-info" style="padding: 1.5rem;">
                <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">${course.title}</h3>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1.5rem;">${course.description}</p>
                <div class="progress-bar" style="height: 6px; margin-bottom: 0.5rem;">
                    <div class="progress-fill" id="progress-fill-${course.id}" style="width: ${course.progress}%"></div>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;"><span id="progress-text-${course.id}">${course.progress}</span>% Completed</span>
                    <button onclick="viewCourse(${course.id})" class="btn-primary" style="padding: 0.4rem 1rem; font-size: 0.85rem;">${course.progress > 0 ? 'Continue' : 'Start'}</button>
                </div>
            </div>
        </div>
    `).join('');

    courseGrid.innerHTML = courseHTML;
    if (continueGrid) continueGrid.innerHTML = courseHTML;
}

function viewCourse(courseId) {
    window.location.href = `/course-player.html?id=${courseId}`;
}

function loadQuizzes() {
    const quizList = document.getElementById('quizList');
    if (!quizList) return;

    currentQuizzes = getQuizzes();
    quizList.innerHTML = currentQuizzes.map(quiz => `
        <div class="glass-card course-card" style="padding: 2rem; text-align: center;">
            <div style="font-size: 3rem; color: var(--primary); margin-bottom: 1.5rem;"><i class="fas fa-file-alt"></i></div>
            <h3 style="margin-bottom: 0.5rem;">${quiz.title}</h3>
            <button onclick="startQuiz(${quiz.id})" class="btn-primary" style="width: 100%;">Start Quiz</button>
        </div>
    `).join('');
}

function startQuiz(quizId) {
    activeQuiz = getQuizzes().find(q => q.id === quizId);
    if (!activeQuiz) return;

    quizState.current = 0;
    quizState.score = 0;

    const quizWindow = document.getElementById('quizWindow');
    const quizContent = document.getElementById('quizContent');
    const quizResult = document.getElementById('quizResult');
    if (quizWindow) quizWindow.classList.remove('hidden');
    if (quizContent) quizContent.classList.remove('hidden');
    if (quizResult) quizResult.classList.add('hidden');

    document.getElementById('quizTitle').textContent = activeQuiz.title;
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const question = activeQuiz.questions[quizState.current];
    document.getElementById('questionText').textContent = question.q;
    document.getElementById('optionsList').innerHTML = question.options.map((option, index) => `
        <div class="quiz-option" onclick="handleQuizAnswer(${index})">${option}</div>
    `).join('');

    const progressFill = document.getElementById('quizProgressFill');
    if (progressFill) {
        progressFill.style.width = `${Math.round((quizState.current / activeQuiz.questions.length) * 100)}%`;
    }
}

function handleQuizAnswer(index) {
    const question = activeQuiz.questions[quizState.current];
    if (index === question.correct) quizState.score++;

    quizState.current++;
    if (quizState.current < activeQuiz.questions.length) {
        renderQuizQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    const quizContent = document.getElementById('quizContent');
    const quizResult = document.getElementById('quizResult');
    if (quizContent) quizContent.classList.add('hidden');
    if (quizResult) quizResult.classList.remove('hidden');
    document.getElementById('finalScore').textContent = `${quizState.score}/${activeQuiz.questions.length}`;
}

function closeQuiz() {
    const quizWindow = document.getElementById('quizWindow');
    const quizContent = document.getElementById('quizContent');
    const quizResult = document.getElementById('quizResult');
    if (quizWindow) quizWindow.classList.add('hidden');
    if (quizContent) quizContent.classList.remove('hidden');
    if (quizResult) quizResult.classList.add('hidden');
}

function loadAssignments() {
    const assignmentsGrid = document.getElementById('assignmentsGrid');
    if (!assignmentsGrid) return;

    currentAssignments = getAssignments();
    assignmentsGrid.innerHTML = currentAssignments.map(a => `
        <div class="glass-card assignment-card" style="margin-bottom: 1rem; padding: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
            <div><h4>${a.title}</h4><p style="font-size: 0.8rem; color: var(--text-muted);">Due: ${a.dueDate}</p></div>
            <div style="display: flex; align-items: center; gap: 2rem;">
                <span style="background: rgba(139, 92, 246, 0.1); color: var(--primary); padding: 0.4rem 1rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600;">${a.status}</span>
                <a href=\"/assignment.html?id=${a.id}\" class=\"btn-primary\" style=\"padding: 0.5rem 1rem; font-size: 0.8rem; text-decoration: none; display: inline-block;\">Solve</a>
            </div>
        </div>
    `).join('');
}

let activeAssignment = null;
let assignmentState = { current: 0, score: 0 };
function solveAssignment(id) {
    activeAssignment = currentAssignments.find(a => a.id === id);
    if (!activeAssignment) return;
    assignmentState = { current: 0, score: 0 };
    let modal = document.getElementById('assignmentModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'assignmentModal';
        modal.className = 'glass-card animate-up';
        modal.style = "position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 2000; padding: 3rem; width: 550px; border: 1px solid var(--accent);";
        document.body.appendChild(modal);
    }
    modal.style.display = 'block';
    showAssignmentQuestion();
}

function showAssignmentQuestion() {
    const modal = document.getElementById('assignmentModal');
    const question = activeAssignment.questions[assignmentState.current];
    modal.innerHTML = `
        <h3 style="margin-bottom: 1.5rem;">${activeAssignment.title}</h3>
        <p style="margin-bottom: 2rem; font-size: 1.2rem;">${question.q}</p>
        <div id="assignmentOptions">
            ${question.options.map((opt, i) => `<div class="quiz-option" onclick="handleAssignmentAnswer(${i})">${opt}</div>`).join('')}
        </div>
    `;
}

function handleAssignmentAnswer(index) {
    const question = activeAssignment.questions[assignmentState.current];
    if (index === question.correct) assignmentState.score++;
    assignmentState.current++;
    if (assignmentState.current < activeAssignment.questions.length) {
        showAssignmentQuestion();
    } else {
        const modal = document.getElementById('assignmentModal');
        modal.innerHTML = `<h3>Submitted!</h3><p style="margin:1.5rem 0;">Score: ${assignmentState.score}/${activeAssignment.questions.length}</p><button onclick="closeAssignment()" class="btn-primary" style="width:100%;">Close</button>`;
        activeAssignment.status = 'Submitted';
        loadAssignments();
    }
}

function closeAssignment() { document.getElementById('assignmentModal').style.display = 'none'; }

function updateWeeklyProgress(percent) {
    const circle = document.getElementById('weeklyProgress');
    const text = document.getElementById('progressPercent');
    if (!circle) return;
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    circle.style.strokeDashoffset = circumference - (percent / 100) * circumference;
    text.textContent = `${percent}%`;
}

function setupProfile() {
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => { e.preventDefault(); alert('Profile updated!'); });
    }
}
