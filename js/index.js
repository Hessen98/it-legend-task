// fill progress---------------------
let progress = document.querySelector('.mobile-view.prog .progress')
let progressSpan = document.querySelector('.mobile-view.prog .progress span')

window.onscroll = function(){
    if (window.scrollY >= progress.offsetTop - screen.height +100) {
        progressSpan.classList.add('fill')
    }
}

// start video ---------------------
let video = document.querySelector('.main-page .video video')
let sectionVideo = document.querySelector('.main-page .video')

video.addEventListener('play' , (e)=>{
    sectionVideo.classList.add('fixed-top')
})

// start icons popup --------------------------------------------

// start ask 
let askIcon = document.querySelector('.main-page a i.ask-me')
let askPopup = document.querySelector('.ask-popup')
let closeAskPopup = document.querySelector('.close-ask-popup')

askIcon.addEventListener( 'click' , (e)=>{
    e.preventDefault()
    askPopup.classList.add('show')
})

closeAskPopup.addEventListener( 'click' , (e)=>{
    e.preventDefault()
    askPopup.classList.remove('show')
})

// start advice 
let adviceIcon = document.querySelector('.main-page a i.random-advice')
let advicePopup = document.querySelector('.advice-popup')
let closeAdvicePopup = document.querySelector('.close-advice-popup')
let randomMessage = document.querySelector('.advice-popup .advice-random p.random-message')
let arrayOfMessage = ['لو كملت بنفس المستوي ده للاسف مش هتقدر تكون موجود معانا انت مقصر في حق نفسك جدا ' ,
    'شد حيلك شوية بتذاكر حلو بس لازم مجهود اكتر مش عايز انبهك تاني',
    'عظيم يا صديقي.. أداءك في الكورس ده أفضل من 60% من باقي الطلبة.. كمّل عايز أشوف اسمك في الليدر بورد هنا',
    'هايل جدا انت من افضل 20 واجد معانا عايزك تخلص الكورس وانت من افضل 10 هايل جدا استمر انا فخور بيك',
    'عايز اقولك انك لو كملت الكورس بنفس مستواك ده انا هحجزلك مكتب عندي في الشركة تنول تشتغل معايا علطول  استمر'
]

let ran = parseInt(Math.random() * 5);
randomMessage.innerHTML = arrayOfMessage[ran];

adviceIcon.addEventListener( 'click' , (e)=>{
    e.preventDefault()
    advicePopup.classList.add('show')
})

closeAdvicePopup.addEventListener( 'click' , (e)=>{
    e.preventDefault()
    advicePopup.classList.remove('show')
})

// start exam

let exam = document.querySelector('.exam')
let clickToShowExam = document.querySelector('.show-exam')
let clickToCloseExam = document.querySelector('.close-exam-popup')

clickToShowExam.addEventListener('click' , ()=>{
    exam.classList.add('show')
})

clickToCloseExam.addEventListener('click' , ()=>{
    exam.classList.remove('show')
})

// start pdf

let pdf = document.querySelector('.file-pdf')
let clickToShowPdf = document.querySelector('.show-pdf')
let clickToClosePdf = document.querySelector('.close-pdf-popup')

clickToShowPdf.addEventListener('click' , ()=>{
    pdf.classList.add('show')
})

clickToClosePdf.addEventListener('click' , (e)=>{
    pdf.classList.remove('show')
})