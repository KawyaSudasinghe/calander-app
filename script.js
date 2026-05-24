function updateCalender(){
    const now = new Date();
    const day = now.getDate();
    const monthsNames = ["january", "febuaruary", "march", "april", "may",
        "june", "july", "august", "september", "october", "november", "december"
    ];
    const month = monthsNames[now.getMonth()];

    document.getElementById("day").textContent = day;
    document.getElementById("month").textContent = month;
}

updateCalender();