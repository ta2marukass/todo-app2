const taskInput =
    document.getElementById("taskInput");

const memoInput =
    document.getElementById("memoInput");

const addButton =
    document.getElementById("addButton");

const taskList =
    document.getElementById("taskList");

const todoPage =
    document.getElementById("todoPage");

const calendarPage =
    document.getElementById("calendarPage");

const resultPage =
    document.getElementById("resultPage");

const todoMenu =
    document.getElementById("todoMenu");

const calendarMenu =
    document.getElementById("calendarMenu");

const resultMenu =
    document.getElementById("resultMenu");

const resultList =
    document.getElementById("resultList");

const calendar =
    document.getElementById("calendar");

const monthTitle =
    document.getElementById("monthTitle");

const prevMonth =
    document.getElementById("prevMonth");

const nextMonth =
    document.getElementById("nextMonth");

const normalInputs =
    document.getElementById("normalInputs");

const onedayInputs =
    document.getElementById("onedayInputs");

let tasks = [];

let currentDate = new Date();

/* 初期化 */

loadTasks();

const taskTypeRadios =
    document.querySelectorAll(
        'input[name="taskType"]'
    );

taskTypeRadios.forEach((radio) => {

    radio.addEventListener(
        "change",
        changeTaskType
    );
});

changeTaskType();

/* flatpickr */

flatpickr(
    "#startDate",
    {
        locale: "ja",
        dateFormat: "Y-m-d",
        allowInput: false
    }
);

flatpickr(
    "#endDate",
    {
        locale: "ja",
        dateFormat: "Y-m-d",
        allowInput: false
    }
);

flatpickr(
    "#oneDate",
    {
        locale: "ja",
        dateFormat: "Y-m-d",
        allowInput: false
    }
);

flatpickr(
    "#startTime",
    {
        locale: "ja",
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: true,
        allowInput: false
    }
);

flatpickr(
    "#endTime",
    {
        locale: "ja",
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: true,
        allowInput: false
    }
);

flatpickr(
    "#oneStartTime",
    {
        locale: "ja",
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: true,
        allowInput: false
    }
);

flatpickr(
    "#oneEndTime",
    {
        locale: "ja",
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: true,
        allowInput: false
    }
);

/* タスク追加 */

addButton.addEventListener(
    "click",
    addTask
);

function addTask() {

    const text =
        taskInput.value.trim();

    const memo =
        memoInput.value.trim();

    if (text === "") return;

    const taskType =
        document.querySelector(
            'input[name="taskType"]:checked'
        ).value;

    let startDate;
    let endDate;

    let startTime;
    let endTime;

    /* 通常 */

    if (taskType === "normal") {

        startDate =
            document.getElementById(
                "startDate"
            ).value;

        endDate =
            document.getElementById(
                "endDate"
            ).value;

        startTime =
            document.getElementById(
                "startTime"
            ).value;

        endTime =
            document.getElementById(
                "endTime"
            ).value;
    }

    /* 1日だけ */

    else {

        startDate =
            document.getElementById(
                "oneDate"
            ).value;

        endDate = startDate;

        startTime =
            document.getElementById(
                "oneStartTime"
            ).value;

        endTime =
            document.getElementById(
                "oneEndTime"
            ).value;
    }

    tasks.push({
        text,
        memo,
        memoplus: true,
        taskType,
        startDate,
        endDate,
        startTime,
        endTime,
        completed: false
    });

    renderTasks();

    taskInput.value = "";

    memoInput.value = "";
}

/* タスク表示 */

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (task.completed) return;

        const li =
            document.createElement("li");

        li.className =
            "task-item";

        let memo = "";

        if (task.memo != "" && task.memoplus) {
            task.memoplus = false;
            memo =
                "メモ: " + task.memo;
        }

        li.innerHTML = `
            <div class="task-info">

                <span class="edit-text">
                    ${task.text}
                </span>

                <small class="edit-date">
                    ${task.startDate}
                    ${task.startTime || ""}
                    ~

                    ${task.endDate}
                    ${task.endTime || ""}
                </small>

                <small class="edit-memo">
                    ${memo}
                </small>

            </div>

            <div class="task-buttons">

                <button class="complete-btn">
                    完了
                </button>

                <button class="delete-btn">
                    削除
                </button>

            </div>
        `;

        /* 内容編集 */

        const editText =
            li.querySelector(
                ".edit-text"
            );

        editText.addEventListener(
            "click",
            () => {

                const newText =
                    prompt(
                        "予定内容を変更",
                        task.text
                    );

                if (
                    newText !== null &&
                    newText.trim() !== ""
                ) {

                    task.text =
                        newText.trim();

                    renderTasks();
                }
            }
        );

        /* 日付編集 */

        const editDate =
            li.querySelector(
                ".edit-date"
            );

        editDate.addEventListener(
            "click",
            () => {

                const newStartDate =
                    prompt(
                        "開始日を入力",
                        task.startDate
                    );

                if (
                    newStartDate !== null &&
                    newStartDate !== ""
                ) {

                    task.startDate =
                        newStartDate;
                }

                const newEndDate =
                    prompt(
                        "終了日を入力",
                        task.endDate
                    );

                if (
                    newEndDate !== null &&
                    newEndDate !== ""
                ) {

                    task.endDate =
                        newEndDate;
                }

                renderTasks();
            }
        );

        /* メモ編集 */

        const editMemo =
            li.querySelector(
                ".edit-memo"
            );

        editMemo.addEventListener(
            "click",
            () => {

                const newMemo =
                    prompt(
                        "メモを変更",
                        task.memo
                    );

                if (newMemo !== null) {

                    task.memo = newMemo;

                    renderTasks();
                }
            }
        );

        /* 完了ボタン */

        const completeButton =
            li.querySelector(
                ".complete-btn"
            );

        completeButton.addEventListener(
            "click",
            () => {

                task.completed = true;

                renderTasks();
            }
        );

        /* 削除ボタン */

        const deleteButton =
            li.querySelector(
                ".delete-btn"
            );

        deleteButton.addEventListener(
            "click",
            () => {

                tasks.splice(index, 1);

                renderTasks();
            }
        );

        taskList.appendChild(li);
    });

    saveTasks();

    renderCalendar();

    renderResults();
}

/* Result表示 */

function renderResults() {

    resultList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (!task.completed) return;

        const li =
            document.createElement("li");

        li.className =
            "result-item";

        let memo = "";

        if (task.memo != "") {

            memo =
                "メモ: " + task.memo;
        }

        li.innerHTML = `
            <button class="delete-btn">
                削除
            </button>

            <div class="task-info">

                <strong>
                    ${task.text}
                </strong>

                <small>
                    ${task.startDate}
                    ${task.startTime || ""}
                    ~

                    ${task.endDate}
                    ${task.endTime || ""}
                </small>

                <small>
                    ${memo}
                </small>

            </div>
        `;

        const deleteButton =
            li.querySelector(
                ".delete-btn"
            );

        deleteButton.addEventListener(
            "click",
            () => {

                tasks.splice(index, 1);

                renderTasks();
            }
        );

        resultList.appendChild(li);
    });
}

/* 保存 */

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

/* 読み込み */

function loadTasks() {

    const saved =
        localStorage.getItem("tasks");

    if (saved !== null) {

        tasks = JSON.parse(saved);

        tasks.forEach((task) => {

            if (
                task.completed === undefined
            ) {

                task.completed = false;
            }

            if (
                task.memo === undefined
            ) {

                task.memo = "";
            }
        });

        renderTasks();
    }
}

/* 入力切替 */

function changeTaskType() {

    const taskType =
        document.querySelector(
            'input[name="taskType"]:checked'
        ).value;

    if (taskType === "normal") {

        normalInputs.classList.remove(
            "hidden"
        );

        onedayInputs.classList.add(
            "hidden"
        );
    }

    else {

        normalInputs.classList.add(
            "hidden"
        );

        onedayInputs.classList.remove(
            "hidden"
        );
    }
}

/* メニュー */

todoMenu.addEventListener(
    "click",
    () => {

        todoPage.classList.remove(
            "hidden"
        );

        calendarPage.classList.add(
            "hidden"
        );

        resultPage.classList.add(
            "hidden"
        );
    }
);

calendarMenu.addEventListener(
    "click",
    () => {

        calendarPage.classList.remove(
            "hidden"
        );

        todoPage.classList.add(
            "hidden"
        );

        resultPage.classList.add(
            "hidden"
        );
    }
);

resultMenu.addEventListener(
    "click",
    () => {

        resultPage.classList.remove(
            "hidden"
        );

        todoPage.classList.add(
            "hidden"
        );

        calendarPage.classList.add(
            "hidden"
        );

        renderResults();
    }
);

/* 月移動 */

prevMonth.addEventListener(
    "click",
    () => {

        currentDate.setMonth(
            currentDate.getMonth() - 1
        );

        renderCalendar();
    }
);

nextMonth.addEventListener(
    "click",
    () => {

        currentDate.setMonth(
            currentDate.getMonth() + 1
        );

        renderCalendar();
    }
);

/* カレンダー */

function renderCalendar() {

    calendar.innerHTML = "";

    const year =
        currentDate.getFullYear();

    const month =
        currentDate.getMonth();

    monthTitle.textContent =
        `${year}年 ${month + 1}月`;

    const firstDay =
        new Date(year, month, 1);

    const lastDay =
        new Date(year, month + 1, 0);

    let startDay =
        firstDay.getDay();

    startDay =
        (startDay + 6) % 7;

    const weekNames =
        ["月", "火", "水", "木", "金", "土", "日"];

    weekNames.forEach((day, index) => {

        const div =
            document.createElement("div");

        div.className = "week";

        if (index === 5) {

            div.classList.add(
                "week-sat"
            );
        }

        else if (index === 6) {

            div.classList.add(
                "week-sun"
            );
        }

        else {

            div.classList.add(
                "week-normal"
            );
        }

        div.textContent = day;

        calendar.appendChild(div);
    });

    /* 空白 */

    for (let i = 0; i < startDay; i++) {

        const blank =
            document.createElement("div");

        calendar.appendChild(blank);
    }

    /* 日付 */

    for (
        let day = 1;
        day <= lastDay.getDate();
        day++
    ) {

        const div =
            document.createElement("div");

        div.className = "day";

        const weekIndex =
            (startDay + day - 1) % 7;

        if (weekIndex === 5) {

            div.classList.add(
                "day-sat"
            );
        }

        else if (weekIndex === 6) {

            div.classList.add(
                "day-sun"
            );
        }

        const number =
            document.createElement("div");

        number.className =
            "day-number";

        number.textContent = day;

        div.appendChild(number);

        const currentDateString =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        tasks.forEach((task) => {

            if (task.completed) return;

            if (
                currentDateString >= task.startDate &&
                currentDateString <= task.endDate
            ) {

                const event =
                    document.createElement("div");

                event.className =
                    "event";

                let memo = "";

                if (task.memo != "") {

                    memo =
                        "\n\nメモ:\n" +
                        task.memo;
                }

                event.title =
                    `${task.startDate} ${task.startTime || ""}
~
${task.endDate} ${task.endTime || ""}${memo}`;

                if (
                    task.taskType === "oneday"
                ) {

                    event.classList.add(
                        "event-oneday"
                    );
                }

                /* 同日 */

                if (
                    task.startDate ===
                    task.endDate
                ) {

                    event.textContent =
                        `${task.startTime || ""}-${task.endTime || ""} ${task.text}`;
                }

                /* 開始日 */

                else if (
                    currentDateString ===
                    task.startDate
                ) {

                    event.textContent =
                        `${task.startTime || ""}- ${task.text}`;
                }

                /* 終了日 */

                else if (
                    currentDateString ===
                    task.endDate
                ) {

                    event.textContent =
                        `-${task.endTime || ""} ${task.text}`;
                }

                /* 中間日 */

                else {

                    event.textContent =
                        task.text;
                }

                div.appendChild(event);
            }
        });

        calendar.appendChild(div);
    }
}