let time_sec = document.getElementById("time");
let select = document.getElementById("btn");
let solve = document.getElementById("question");
let a = document.getElementById("a");
let b = document.getElementById("b");
let c = document.getElementById("c");
let d = document.getElementById("d");
let Name = document.getElementById("Name");
let login = document.getElementById("Login");
let guest = document.getElementById("guest");
let answer = document.querySelectorAll(".answer button");
let qnumber = document.getElementById("qnumber");

main();

let score = 0;
let numb = 0;
let count = 1;
let history = [];
let currectAnswer = []

login.addEventListener('click', () => {
    if(Name.value === "" || Name.value > 0 || Name.value < 0) {
        alert("Enter Your Correct Name");
    } else {
        log();
        chapter()
        user = document.getElementById("usern") 
        user.innerHTML = Name.value;  
    }
});

guest.addEventListener("click" , ()=> {
    user = document.getElementById("usern") 
    user.innerHTML = "Guest";
    log();
    chapter()
});

function log() {
    empty = document.getElementById("first")
    empty.classList.add("hidden")
    full = document.getElementById("second");
    full.classList.remove("hidden");
    time()
}

for(let opt of answer) {
    opt.addEventListener("click" , () => {
        select.disabled = false;
        userans = opt.value;      
    });
}

select.addEventListener("click" , () => {  
    close();
    time_sec.innerHTML = `Time: 60`;
    history.push(userans);
    currectAnswer.push(currceta);
    if(userans === currceta) {
        score = score + 1;
        numb = numb + 1;
    } 
    if (count === 10){
        result()
        main()
        count = 0;
        score = 0;       
    }
    count++;
    qnumber.innerHTML = count;
    select.disabled = true;
    chapter()
    time() 
});

const time = () => {
    let sec = 60;
    intervalId = setInterval(() => {
        sec--;
        if (sec === 0) {
            history.push("null");
            if (count === 10){
                result()
                count = 0;
                score = 0;
            }
            close();
            time_sec.innerHTML = `Time: 60`;
            count++;
            qnumber.innerHTML = count;
            currectAnswer.push(currceta);
            chapter()
            time()
        }
        time_sec.innerHTML = `Time: ${sec}`;
    }, 1000);
}


function close() {
    clearInterval(intervalId);
}


let i = 0; 
let data = [];

function chapter() {
    if (count <= 10) {
    quizdata = data ;
    currceta = data[i].answer;
    solve.innerHTML = data[i].question;
    a.innerHTML = data[i].options[0];
    b.innerHTML = data[i].options[1];
    c.innerHTML = data[i].options[2];
    d.innerHTML = data[i].options[3];
    a.value = data[i].options[0];
    b.value = data[i].options[1];
    c.value = data[i].options[2];
    d.value = data[i].options[3]; 
    i++;   
}}

async function main() {
    try{
        const response = await fetch('quiz.json');
        const allQuestions = await response.json();

        let shuffled = [...allQuestions];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            let randomTen = shuffled.slice(0, 10);                        
            for(let i = 0; i < randomTen.length ; i++) {
                data.push(randomTen[i]); 
            }            
        } catch (error) {
    console.error("Error loading JSON data:", error);
  } 
 }

function result() {
    last = document.getElementById("scrol");
    last.classList.remove("hidden");
    full = document.getElementById("second");
    full.classList.add("hidden");
    number = document.getElementById("finalnumber");
    number.innerHTML = `${score} / 10 `
}


let currectdiv = document.getElementById("currect");
let indexdiv = document.getElementById("index");
let yourn = document.getElementById("yourn")
let lastlin = document.getElementById("lastlin")

function retckfun() {
    lastlin.className = "hidden";
    close()
    last = document.getElementById("scrol");
    score = 0;
    count = 1;
    last.classList.add("hidden");
    full = document.getElementById("second");
    full.classList.remove("hidden");
    history = [];
    currectAnswer = [];
    time()
    userAnswer.disabled = false;
    yourn.innerHTML = "<div class='heading'>Your Answer</div> " ;
    currectdiv.innerHTML= "<div class='heading'>Currect Option</div> ";
    indexdiv.innerHTML= "<div class='heading'>index</div>";
}

function userb() {
     lastlin.className = "lastlin";
    currectAnswer.forEach((item, index) => {
        const newDiv = document.createElement('div');
        const indDiv = document.createElement('div');
        newDiv.classList.add('answersame');
        indDiv.classList.add('indexall');  
        newDiv.innerHTML = ` ${item}`; 
        indDiv.textContent = `${index + 1}`;
        currectdiv.appendChild(newDiv);
        indexdiv.appendChild(indDiv);
    })
     let j = 0;
    history.forEach((item) => {
        const youDiv = document.createElement('div');
        youDiv.innerHTML = item;
        if(history[j] === currectAnswer[j]) {
            youDiv.classList.add('green');
            
        } else {
            youDiv.classList.add('red');
        }
        j++
        youDiv.classList.add('answersame');
        yourn.appendChild(youDiv)
    })
}    
let firsttime = 0;
let firsttimeb = 0;

 let retake = document.getElementById("ReTake");
 retake.addEventListener("click" , () =>{
    retckfun()
    numb = 0;
    firsttime = 0;

 })


let userAnswer = document.getElementById("userAnswer");
userAnswer.addEventListener("click" , () => {
    if (firsttime === 0) {
        userb()
        firsttime++
    } 
    if(firsttimeb === 0) {
         lastlin.className = " lastlin";
    }
   
})
 

let download = document.getElementById("download")
let certi = document.getElementById("certi");
let down = document.getElementById("down");
 let candi = document.getElementById("candi");
download.addEventListener("click" , ()=> {
    if(Name.value === "") {
        alert("Only Enrolled Candinates Can Download Certificate" )
    } else if(numb < 5) {
        alert("Score Is Less Then 6 " )
    } else {
        down.classList.remove("hidden");
        certi.classList.remove("hidden");
        last = document.getElementById("scrol");
        last.classList.add("hidden");
        lastlin.className = "hidden";
       
        let cgp = document.getElementById("cpg");
        let cgpa
        if (numb === 6) {
            cgpa = "2.00 CGPA";
        } else if (numb === 7) {
            cgpa =" 2.50 CGPA";
        } else if (numb === 8) {
            cgpa = "3.00 CGPA";
        } else if (numb === 9) {
            cgpa = "3.50 CGPA";
        } else if (numb === 10) {
            cgpa =" 4.00 CGPA";
        }
        candi.innerHTML = `___${Name.value}___`;
        cgp.innerHTML = cgpa;
    }
    
})

let back = document.getElementById("back");
back.addEventListener("click" , ()=> {
    firsttimeb = 0;
    last = document.getElementById("scrol");
    down = document.getElementById("down");
    last.classList.remove("hidden")
    certi.classList.add("hidden")
    down.classList.add("hidden")

})

let downn = document.getElementById("downn");
downn.addEventListener("click" , ()=> {
    window.print();
})



let date = new Date();
let today = document.getElementById("Section");
let year = document.getElementById("date");
const monthn = date.toLocaleString('default', { month: 'short' });

year.innerHTML = `${date.getDate()} ${monthn} ${date.getFullYear()}`
today.innerHTML = `${date.getFullYear()} - ${date.getFullYear()-4}`