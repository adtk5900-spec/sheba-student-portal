const students = {
    "101": {
        name: "Adonay",
        password: "1234",
        grades: { Math: 85, English: 90, Physics: 78 }
    },
    "102": {
        name: "Abel",
        password: "5678",
        grades: { Math: 75, English: 80, Physics: 82 }
    },
    "103": {
        name: "Abeba",
        password: "91011",
        grades: { Math: 92, English: 88, Physics: 95 }
    },
    "104": {
        name: "Hanna",
        password: "121314",
        grades: { Math: 80, English: 85, Physics: 89 }
    }
};

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const code = document.getElementById("studentCode").value.trim();
    const password = document.getElementById("password").value;
    const student = students[code];

    if (!student || student.password !== password) {
        alert("Incorrect code or password!");
        return;
    }

    const grades = student.grades;
    const average = Object.values(grades).reduce((a, b) => a + b, 0)
                    / Object.values(grades).length;

    document.getElementById("loginForm").hidden = true;

    document.getElementById("dashboard").hidden = false;
    document.getElementById("dashboard").innerHTML = `
        <h2>Welcome, ${student.name}!</h2>
        <h3>Your Academic Results</h3>
        ${Object.entries(grades).map(([subject, mark]) =>
            `<p>${subject}: ${mark}/100</p>`
        ).join("")}
        <h3>Average: ${average.toFixed(1)}%</h3>
        <h3>Status: ${average >= 50 ? "PASS" : "FAIL"}</h3>
    `;
});
