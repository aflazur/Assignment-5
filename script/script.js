const date = document.getElementById('date');
function currentDate() {
    const current = new Date();
    date.innerText = current.toDateString();
}
currentDate();
const completedBtns = document.querySelectorAll(".completed-btn");
for (const completeBtn of completedBtns) {
    completeBtn.addEventListener("click", function () {
        alert('Board updated Successfully');

        let taskAssigned = parseInt(document.getElementById('taskAssigned').innerText);

        let taskCount = parseInt(document.getElementById("navCount").innerText);

        if (taskAssigned > 0) {
            document.getElementById('taskAssigned').innerText = taskAssigned - 1;
            document.getElementById("navCount").innerText = taskCount + 1;

            const title = this.closest(".card-body").querySelector(".card-title").innerText;

            const historyContainer = document.getElementById('history');

            const time = new Date().toLocaleTimeString();

            const div = document.createElement('div');
            div.classList.add("w-[318px]", "h-auto", "p-[10px]", "text-xl", "font-normal", "mt-[39px]", "bg-[#F4F7FF]", "rounded-lg");
            div.innerHTML = `
            <p>You have completed the task ${title} at ${time}. </p>
            `
            historyContainer.appendChild(div);

            this.disabled = true;
            this.classList.add("opacity-100", "cursor-not-allowed");

            if (parseInt(document.getElementById('taskAssigned').innerText) === 0) {
                alert('Congrates!!! You completed all the current task');
            }
        }

        document.getElementById('clearBtn').addEventListener('click', function () {
            document.getElementById("history").innerHTML = "";
        })

    })
    const colors = ["#F4F7FF", "#FFE5E5", "#E5FFFA", "#FFF8E5", "#E5E9FF"];
    let colorIndex = 0;
    document.getElementById('themeBtn').addEventListener("click", function () {
        colorIndex = (colorIndex + 1) % colors.length;
        document.body.style.backgroundColor = colors[colorIndex];

    })

}