var count = 1

var nextbtn = document.getElementById('nextbtn')
var backbtn = document.getElementById('backbtn')

function question() {
    switch (count) {
        case 1:
            document.getElementById('title2').innerText = "Question 1 sur 5"
            document.getElementById('percent2').innerText = "20% complété"
            document.getElementById('completedPercent').style.width = "20%"
            break;
        case 2:
            document.getElementById('title2').innerText = "Question 2 sur 5"
            document.getElementById('percent2').innerText = "40% complété"
            document.getElementById('completedPercent').style.width = "40%"
            break;
        case 3:
            document.getElementById('title2').innerText = "Question 3 sur 5"
            document.getElementById('percent2').innerText = "60% complété"
            document.getElementById('completedPercent').style.width = "60%"
            break;
        case 4:
            document.getElementById('title2').innerText = "Question 4 sur 5"
            document.getElementById('percent2').innerText = "80% complété"
            document.getElementById('completedPercent').style.width = "80%"
            break;
        case 5:
            document.getElementById('title2').innerText = "Question 5 sur 5"
            document.getElementById('percent2').innerText = "100% complété"
            document.getElementById('completedPercent').style.width = "100%"
            document.getElementById('completedPercent').style.borderTopRightRadius = "6px"
            document.getElementById('completedPercent').style.borderBottomRightRadius = "6px"
            break;
        default:
            if (count > 5) {
                count = 5
            }
}
}

nextbtn.onclick = function() {
    count++
    question()
}

backbtn.onclick = function() {
    count--
    question()
}