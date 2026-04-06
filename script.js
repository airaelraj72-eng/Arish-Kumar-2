// Activity data (static array)
let activities = [
    { id: 1, name: "HTML Practice", completed: false },
    { id: 2, name: "CSS Styling", completed: false },
    { id: 3, name: "JavaScript Basics", completed: false },
    { id: 4, name: "Mini Project", completed: false }
];

// DOM elements
const list = document.getElementById("activityList");
const progress = document.getElementById("progress");

// Render activities
function renderActivities() {
    list.innerHTML = "";

    activities.forEach(activity => {
        const li = document.createElement("li");

        // Add completed class
        if (activity.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${activity.name}</span>
            <button onclick="toggleComplete(${activity.id})">
                ${activity.completed ? "Done" : "Complete"}
            </button>
        `;

        list.appendChild(li);
    });

    updateProgress();
}

// Toggle activity status
function toggleComplete(id) {
    activities = activities.map(activity => {
        if (activity.id === id) {
            activity.completed = !activity.completed;
        }
        return activity;
    });

    renderActivities();
}

// Update progress
function updateProgress() {
    const completedCount = activities.filter(a => a.completed).length;
    const total = activities.length;

    progress.innerText = `${completedCount} out of ${total} activities completed`;

    // Edge case: all completed
    if (completedCount === total) {
        progress.innerText += " 🎉 All Done!";
    }
}

// Initial render
renderActivities();