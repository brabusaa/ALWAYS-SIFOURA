
let noClicks = 0;

const noMessages = [
    "Are you sure?",
    "You know that you are my always",
    "Just think about it!",
    "If you say no, I will be sad",
    "Really sure?"
];

const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const mainContainer = document.getElementById("mainContainer");
const loveContainer = document.getElementById("loveContainer");
const restartBtn = document.getElementById("restart");

noBtn.addEventListener("click", function () {

    if (noClicks < noMessages.length) {
        noBtn.innerText = noMessages[noClicks];
        noClicks++;
    }

    if (noClicks >= noMessages.length) {
        yesBtn.innerHTML = "Yes<br><span style='font-size:14px;'>I knew you would choose yes from the beginning</span>";

        yesBtn.style.position = "relative";
        yesBtn.style.transform = "scale(1.3)";
        yesBtn.style.zIndex = "10";
    }

});

yesBtn.addEventListener("click", function () {
    mainContainer.style.display = "none";
    loveContainer.style.display = "block";
});

restartBtn.addEventListener("click", function () {
    location.reload();
});
