// ======================
// ELEMENT
// ======================

const lobby = document.getElementById("lobby");
const game = document.getElementById("game");

const background = document.getElementById("background");
const character = document.getElementById("character");

const dialogueBox = document.getElementById("dialogueBox");
const nameBox = document.getElementById("nameBox");

const startBtn = document.getElementById("startBtn");

const fade = document.getElementById("fade");

const bgm = document.getElementById("bgm");

const nameInputScreen =
document.getElementById("nameInputScreen");

const playerNameInput =
document.getElementById("playerName");

const confirmName =
document.getElementById("confirmName");

const choices =
document.getElementById("choices");

// ======================
// DATA
// ======================

let playerName = "Player";

let typing = false;

let currentText = "";

// ======================
// SAKURA
// ======================

const sakuraContainer =
document.getElementById("sakura-container");

function createSakura(){

    const sakura =
    document.createElement("div");

    sakura.classList.add("sakura");

    sakura.innerHTML = "🌸";

    sakura.style.left =
    Math.random()*100+"vw";

    sakura.style.animationDuration =
    (5 + Math.random()*8)+"s";

    sakura.style.opacity =
    Math.random();

    sakuraContainer.appendChild(sakura);

    setTimeout(()=>{
        sakura.remove();
    },13000);
}

setInterval(createSakura,500);

// ======================
// AUDIO
// ======================

function playMusic(file){

    bgm.src = file;

    bgm.volume = 0.4;

    bgm.play();
}

function fadeOutMusic(){

    let fadeAudio =
    setInterval(()=>{

        if(bgm.volume > 0.05){

            bgm.volume -= 0.05;

        }else{

            bgm.pause();

            clearInterval(fadeAudio);
        }

    },200);
}

// ======================
// FADE
// ======================

function fadeInBlack(callback){

    fade.style.background = "black";

    fade.style.opacity = "1";

    setTimeout(()=>{

        if(callback) callback();

    },1000);
}

function fadeOutBlack(){

    fade.style.opacity = "0";
}

function fadeInWhite(callback){

    fade.style.background = "white";

    fade.style.opacity = "1";

    setTimeout(()=>{

        if(callback) callback();

    },1000);
}

function fadeOutWhite(){

    fade.style.opacity = "0";
}

// ======================
// BACKGROUND
// ======================

function changeBG(file){

    background.src = file;
}

// ======================
// CHARACTER
// ======================

function showCharacter(file){

    character.style.opacity = 0;

    setTimeout(()=>{

        character.src = file;

        character.style.opacity = 1;

    },200);
}

function hideCharacter(){

  character.style.opacity = 0;

}

// ======================
// TYPING EFFECT
// ======================

function typeText(text){

    typing = true;

    currentText = text;

    dialogueBox.innerHTML = "";

    let i = 0;

    let interval =
    setInterval(()=>{

        dialogueBox.innerHTML +=
        text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(interval);

            typing = false;
        }

    },25);
}

// ======================
// NAMA PLAYER
// ======================

function askName(){

    nameInputScreen.style.display =
    "flex";
}

confirmName.onclick = ()=>{

    let value =
    playerNameInput.value.trim();

    if(value !== ""){

        playerName = value;

    }

    nameInputScreen.style.display =
    "none";

   startAfterName();
};

function startAfterName(){

    currentScene = story.length;

    const introAfterName = [

    {
        speaker:"Mikka",
        text:`Oh, ${playerName}! Murid pindahan ya? Berarti masih baru di sini... Oh ya, mau aku kenalin temanku nggak?`,
        char:"Rimuru_bicara4.png"
    },

    {
        speaker:"???",
        text:"Teman...mu?",
        char:null
    },

    {
        speaker:"Mikka",
        text:"Yup, temanku! Dia orang yang... yah gimana jelasinnya ya... yah gitu deh.",
        char:"Rimuru_bingung.png"
    }

    ];

    story.push(...introAfterName);

    showScene();
}

// ======================
// CHOICE SYSTEM
// ======================

function clearChoices(){

    choices.innerHTML = "";
}

function addChoice(text,callback){

    const btn =
    document.createElement("button");

    btn.className =
    "choiceBtn";

    btn.innerText =
    text;

    btn.onclick =
    callback;

    choices.appendChild(btn);
}

// ======================
// STORY
// ======================

let currentScene = 0;

let question1Done = false;
let question2Done = false;
let question3Done = false;

const story = [

{
speaker:"???",
text:"(Sekolah, ya......)",
bg:"School.png",
char:null
},

{
speaker:"???",
text:"(Ah, jadi ini sekolah yang terkenal itu ya...)",
bg:"School_2.png",
char:null
},

{
speaker:"???",
text:"(Yosh, aku sudah menjadi murid di sekolah ini. Saatnya serius dalam belajar!)",
bg:null,
char:null
},

{
speaker:"???",
text:"Aku mengelilingi setiap lorong sekolah, namun bingung dimana kelasku.",
bg:"Lorong_1.png",
char:null
},

{
speaker:"???",
text:"...",
bg:null,
char:null
},

{
speaker:"???",
text:".....",
bg:"Lorong_2.png",
char:null
},

{
speaker:"???",
text:"................",
bg:"Lorong_3.png",
char:null
},

{
speaker:"???",
text:"(Etto, jadi ini kelasku, atau yang ini, atau....)",
bg:null,
char:null
},

{
speaker:"???",
text:"(Aahh bingung! Aku ngga tau yang mana kelasku!)",
bg:null,
char:null
},

{
speaker:"???",
text:"(Aku harus gimana ya....)",
bg:null,
char:null
},

{
speaker:"Tak Dikenal",
text:"Maaf, kamu siapa ya? Kayaknya kamu lagi kebingungan. Kamu butuh bantuan kah?",
bg:null,
char:"Rimuru_menjulurkan_lengan.png"
},

{
speaker:"???",
text:"(Ehh, dia tanya ke aku kah?)",
bg:null,
char:null
},

{
speaker:"Mikka",
text:"Maaf lupa kenalin diri. Aku salah satu murid di sekolah ini, namaku Mikka. Salam kenal ya!",
bg:"Class.png",
char:"Rimuru_bingung.png",
fade:true
},

{
speaker:"???",
text:"Oh... Ya, maaf. Namaku.....",
bg:null,
char:null,
askName:true
}

];

function showScene(){

    const scene =
    story[currentScene];

    if(!scene) return;

    if(scene.bg){

    if(scene.fade){

        fadeInBlack(()=>{

            changeBG(scene.bg);

            fadeOutBlack();

        });

    }else{

        changeBG(scene.bg);

    }

}

    if(scene.char){

        showCharacter(scene.char);

    }else{

        //karakter tetap ditampilkan
    }

    if(scene.speaker === ""){

    nameBox.style.display = "none";

}else{

    nameBox.style.display = "block";

    nameBox.innerText =
    scene.speaker;
}

    typeText(scene.text);

    if(scene.askName){

        setTimeout(()=>{

            askName();

        },1000);
    }
}

startBtn.onclick = ()=>{

    fadeInBlack(()=>{

        lobby.style.display =
        "none";

        game.style.display =
        "block";

        fadeOutBlack();

        playMusic("Class_2.mp3");

        currentScene = 0;

        showScene();

    });

};

dialogueBox.onclick = ()=>{

    if(typing) return;

    currentScene++;

    if(currentScene < story.length){

        showScene();

    }else{

        showQuestions();

    }
};

window.onload = ()=>{

  playMusic("Lobby_Theme.mp3");

};

function showQuestions(){

    clearChoices();

    if(!question1Done){

        addChoice(
        "Memangnya siapa teman yang kamu maksud?",
        question1
        );

    }

    if(!question2Done){

        addChoice(
        "Senior Faza, emangnya punya latar kayak gimana?",
        question2
        );

    }

    if(!question3Done){

        addChoice(
        "Lalu apa kesukaan dan prestasi dari senior?",
        question3
        );

    }

    if(
        question1Done &&
        question2Done &&
        question3Done
    ){

        addChoice(
        "Lanjut...",
        endingPart
        );

    }
}

function question1(){

    question1Done = true;

    clearChoices();

    nameBox.innerText = "Mikka";

    showCharacter("Rimuru_bicara5.png");

    typeText(
    "Dia namanya Faza Nasywan Nugroho, angkatan ke-58 dari sekolah ini."
    );

    dialogueBox.onclick = ()=>{

        if(typing) return;

        showCharacter("Rimuru_bicara5.png");

        typeText(
        "Dia sejurusan denganmu, sama-sama TJKT."
        );

        dialogueBox.onclick = ()=>{

            if(typing) return;

            showCharacter("Rimuru_bicara3.png");

            typeText(
            "Dia anak yang memakai kacamata, suka bersosialisasi, dan cukup aktif."
            );

            dialogueBox.onclick = ()=>{

                if(typing) return;

                typeText(
                "Apakah kamu bisa melampauinya?"
                );

                dialogueBox.onclick = ()=>{

                    if(typing) return;

                    showQuestions();

                };

            };

        };

    };

}

function question2(){

    question2Done = true;

    clearChoices();

    nameBox.innerText = "Mikka";

    showCharacter("Rimuru_bicara.png");

    typeText(
    "Wah wah, belum ketemu udah manggil senior aja nih?"
    );

    dialogueBox.onclick = ()=>{

        if(typing) return;

        showCharacter("Rimuru_bicara2.png");

        typeText(
        "Dia berasal dari keluarga biasa dengan kehidupan yang sederhana."
        );

        dialogueBox.onclick = ()=>{

            if(typing) return;

            showCharacter("Rimuru_bicara4.png");

            typeText(
            "Dia berasal dari SMP Raden Paku dan masuk TJKT untuk meningkatkan kemampuannya."
            );

            dialogueBox.onclick = ()=>{

                if(typing) return;

                typeText(
                "Selebihnya, coba tanya langsung ke orangnya nanti."
                );

                dialogueBox.onclick = ()=>{

                    if(typing) return;

                    showQuestions();

                };

            };

        };

    };

}

function question3(){

    question3Done = true;

    clearChoices();

    nameBox.innerText = "Mikka";

    showCharacter("Rimuru_bingung.png");

    typeText(
    "Dia suka membaca novel fantasi, misteri, dan cerita penuh teka-teki."
    );

    dialogueBox.onclick = ()=>{

        if(typing) return;

        showCharacter("Rimuru_bicara3.png");

        typeText(
        "Dia juga dulu cukup jago menggambar."
        );

        dialogueBox.onclick = ()=>{

            if(typing) return;

            showCharacter("Rimuru_bicara2.png");

            typeText(
            "Kalau soal prestasi, dia masih berharap suatu hari bisa ikut kompetisi atau olimpiade."
            );

            dialogueBox.onclick = ()=>{

                if(typing) return;

                typeText(
                "Aku sedikit kasihan sih... karena dia sering menunggu kesempatan itu."
                );

                dialogueBox.onclick = ()=>{

                    if(typing) return;

                    showQuestions();

                };

            };

        };

    };

}

function endingPart(){

    clearChoices();

    fadeInBlack(()=>{

        fadeOutBlack();

        nameBox.innerText = "";

        showCharacter("Rimuru_bicara5.png");

        typeText("Eh, sudah masuk ya?");

        dialogueBox.onclick = ()=>{

            if(typing) return;

            showCharacter(
            "Rimuru_menjulurkan_lengan.png"
            );

            typeText(
            "Kalau begitu ayo ku tunjukkan kelasnya kepadamu!"
            );

            dialogueBox.onclick = ()=>{

                if(typing) return;

                fadeInWhite(()=>{

                    hideCharacter();

                    changeBG("file_ending.png");

                    playMusic("Ending.mp3");

                    fadeOutWhite();

                    nameBox.innerText = "";

                    typeText(
                    "Thanks For Playing\n\nVN By Faza Nasywan Nugroho"
                    );

                    clearChoices();

                    addChoice(
                    "Back To Lobby",
                    ()=>{

                        fadeOutMusic();

                        setTimeout(()=>{

                            location.reload();

                        },2500);

                    }
                    );

                });

            };

        };

    });

}