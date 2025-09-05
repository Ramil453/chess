const leftButton = document.querySelector('.slider-left-btn')
const rightButton = document.querySelector('.slider-right-btn')
const changeNumber = document.querySelector('.change-number')
const participantsCards = document.querySelector('.participants-cards')
const hideParticipantsCards = document.querySelector('.hide-participants-cards')
const stagesLeftButton = document.querySelector('.stages-left-button')
const stagesRightButton = document.querySelector('.stages-right-button')

// stages cards

const firstCard = document.querySelector('.first-card')
const secondCard = document.querySelector('.second-card')
const thirdCard = document.querySelector('.third-card')
const fourthCard = document.querySelector('.fourth-card')
const fifthCard = document.querySelector('.fifth-card')
const sixthCard = document.querySelector('.sixth-card')
const seventhCard = document.querySelector('.seventh-card')

const circleArr = []

const circle = document.querySelectorAll('.circle').forEach(e => {
	circleArr.push(e)
})

// function leftSlideTimer() {
//  setTimeout(() => {
// 		participantsCards.style.transform = 'translate(0, 0) '
// 		hideParticipantsCards.style.transform = 'translate(100%, 0)'
// 		changeNumber.innerHTML = '3'
// 		rightSlideTimer()
//  }, 4000)
// }

// function rightSlideTimer () {
//  setTimeout(() => {
// 		participantsCards.style.transform = 'translate(-100%, 0) '
// 		hideParticipantsCards.style.transform = 'translate(0, 0)'
// 		changeNumber.innerHTML = '6'
// 		leftSlideTimer()
//  }, 4000)
// }

// rightSlideTimer()

rightButton.addEventListener('click', function () {
	participantsCards.style.transform = 'translate(-100%, 0) '
	hideParticipantsCards.style.transform = 'translate(0, 0)'
	changeNumber.innerHTML = '6'
})

leftButton.addEventListener('click', function () {
	participantsCards.style.transform = 'translate(0, 0) '
	hideParticipantsCards.style.transform = 'translate(100%, 0)'
	changeNumber.innerHTML = '3'
	rightButton.style.removeProperty('background-color')
})



const hideLeftButton = document.querySelector('.hide-left-btn')
const hideRightButton = document.querySelector('.hide-right-btn')

const firstParticipantsCard = document.querySelector('.first-participants-card')
const secondParticipantsCard = document.querySelector('.second-participants-card')
const thirdParticipantsCard = document.querySelector('.third-participants-card')
const fourthParticipantsCard = document.querySelector('.fourth-participants-card')
const fifthParticipantsCard = document.querySelector('.fifth-participants-card')
const sixthParticipantsCard = document.querySelector('.sixth-participants-card')

const participantChangedNumber = document.getElementById('change-number')

let participantSliderCounter = 0

function otherSlideFunc(a, b, aNum, bNum) {
	a.style.transform = `translate(${aNum}%, 0)`
	b.style.transform = `translate(${bNum}%, 0)`
}

hideLeftButton.addEventListener('click', function() {
	participantSliderCounter--
	if(participantSliderCounter === 4) {
		otherSlideFunc(sixthParticipantsCard, fifthParticipantsCard, 600, -200)
		participantChangedNumber.innerHTML = '5'
		sixthParticipantsCard.classList.remove('width')
		fifthParticipantsCard.classList.add('width')
	}
	if(participantSliderCounter === 3) {
		otherSlideFunc(fifthParticipantsCard, fourthParticipantsCard, 600, -150)
		participantChangedNumber.innerHTML = '4'
		fifthParticipantsCard.classList.remove('width')
		fourthParticipantsCard.classList.add('width')
	}
	if(participantSliderCounter === 2) {
		otherSlideFunc(fourthParticipantsCard, thirdParticipantsCard, 600, 0)
		participantChangedNumber.innerHTML = '3'
	}
	if(participantSliderCounter === 1) {
		otherSlideFunc(thirdParticipantsCard, secondParticipantsCard, 600, 0)
		participantChangedNumber.innerHTML = '2'
	}
	if(participantSliderCounter === 0) {
		otherSlideFunc(secondParticipantsCard, firstParticipantsCard, 600, 0)
		participantChangedNumber.innerHTML = '1'
	}
})

hideRightButton.addEventListener('click', function() {
	participantSliderCounter++
	if(participantSliderCounter === 1) {
		otherSlideFunc(firstParticipantsCard, secondParticipantsCard, -300, 0)
		secondParticipantsCard.classList.add('center-card')
		participantChangedNumber.innerHTML = '2' 
	}
	if(participantSliderCounter === 2) {
		otherSlideFunc(secondParticipantsCard, thirdParticipantsCard, -300, 0)
		participantChangedNumber.innerHTML = '3' 
	}
	if(participantSliderCounter === 3) {
		otherSlideFunc(thirdParticipantsCard, fourthParticipantsCard, -300, -150)
		participantChangedNumber.innerHTML = '4' 
		fourthParticipantsCard.classList.add('width')

	}
	if(participantSliderCounter === 4) {
		otherSlideFunc(fourthParticipantsCard, fifthParticipantsCard, -600, -200)
		participantChangedNumber.innerHTML = '5' 
		fourthParticipantsCard.classList.remove('width')
		fifthParticipantsCard.classList.add('width')
	}
	if(participantSliderCounter === 5) {
		otherSlideFunc(fifthParticipantsCard, sixthParticipantsCard, -800, -250)
		participantChangedNumber.innerHTML = '6' 
		fifthParticipantsCard.classList.remove('width')
		sixthParticipantsCard.classList.add('width')
	}
	if(participantSliderCounter > 5) {
		participantSliderCounter = 5
	}
})




let stagesSliderCounter = 0

function slideFunc(a, b, c, aNum, bNum, cNum) {
	a.style.transform = `translate(${aNum}%, 0)`
	b.style.transform = `translate(${bNum}%, 0)`
	c.style.transform = `translate(${cNum}%, 0)`
}

stagesLeftButton.addEventListener('click', function () {
	stagesSliderCounter--
	if(stagesSliderCounter === 3) {
				slideFunc(seventhCard, seventhCard, sixthCard, +150, +150, 0)
				circleArr[4].classList.remove('active')
				circleArr[3].classList.add('active')
	}
	if(stagesSliderCounter === 2) {
				slideFunc(fourthCard, fifthCard, sixthCard, 0, 0, +150)
				circleArr[3].classList.remove('active')
				circleArr[2].classList.add('active')
	}
	if(stagesSliderCounter === 1) {
				slideFunc(fourthCard, fifthCard, thirdCard, +150, +150, 0)
				circleArr[2].classList.remove('active')
				circleArr[1].classList.add('active')
	}
	if(stagesSliderCounter === 0) {
				slideFunc(firstCard, secondCard, thirdCard, 0, 0, +150)
				circleArr[1].classList.remove('active')
				circleArr[0].classList.add('active')
	}
	if(stagesSliderCounter < 0) {
		stagesSliderCounter = 0
	}
})


stagesRightButton.addEventListener('click', function () {
	stagesSliderCounter++
	if (stagesSliderCounter === 1) {
		slideFunc(firstCard, secondCard, thirdCard, -150, -250, 0)
		circleArr[0].classList.remove('active')
		circleArr[1].classList.add('active')
	}
	if (stagesSliderCounter === 2) {
		slideFunc(thirdCard, fourthCard, fifthCard, -150, 0, 0)
		circleArr[1].classList.remove('active')
		circleArr[2].classList.add('active')
	}
	if (stagesSliderCounter === 3) {
		slideFunc(fourthCard, fifthCard, sixthCard, -150, -150, 0)
		circleArr[2].classList.remove('active')
		circleArr[3].classList.add('active')
	}
	if (stagesSliderCounter === 4) {
		slideFunc(fourthCard, sixthCard, seventhCard, -150, -150, 0)
		circleArr[3].classList.remove('active')
		circleArr[4].classList.add('active')
	}
	if (stagesSliderCounter > 4) {
		stagesSliderCounter = 4
	}
	console.log(stagesSliderCounter)
})

const scrollBtn = document.querySelector('.black-btn')
const scrollBtn2 = document.querySelector('.transparent-btn')
const tournamentSection = document.querySelector('.main-tournament-section')
const gameInfoSection = document.querySelector('.game-info-section')

scrollBtn.addEventListener('click', function () {
	tournamentSection.scrollIntoView({ behavior: 'smooth' })
})

scrollBtn2.addEventListener('click', function () {
	gameInfoSection.scrollIntoView({ behavior: 'smooth' })
})


