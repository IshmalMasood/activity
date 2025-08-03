const cardTitle = document.getElementById('cardTitle');
const cardMessage = document.getElementById('cardMessage');
const cardImage = document.getElementById('cardImage');
const cardSender= document.getElementById('cardSender');
const personalizationButton= document.getElementById('personalizeButton');

cardTitle.textContent="hi"
cardMessage.textContent='Hello, this is a personalized message!';
cardSender.textContent='its sunday'
cardImage.src ="https://www.smythson.com/uk/women"


personalizationButton.addEventListener('click',function() {
    const newTitle= prompt('Enter a new title for the card:');
    if( newTitle) {
        cardTitle.textContent = newTitle;
    
}

    const newMessage = prompt('Enter a new message for the card:');
    if (newMessage) {
        cardMessage.textContent = newMessage;
    }

    const newSender = prompt('Enter the senders name:');
    if (newSender) {
        cardSender.textContent = newSender;
    }

    const newImageUrl = prompt('Enter a new image URL:');
    if (newImageUrl) {
        cardImage.src = newImageUrl;
    }
});
 






