const textInput = document.getElementById('text-input');
const wordCount = document.getElementById('word-count');
const charCount = document.getElementById('char-count');
const charNoSpaceCount = document.getElementById('char-no-space-count');


textInput.addEventListener('input', () => {
    const text = textInput.value;

    
    charCount.textContent = text.length;

    
    const charactersNoSpaces = text.replace(/\s/g, '');
    charNoSpaceCount.textContent = charactersNoSpaces.length;

    

    if (cleanedText === '') {
        wordCount.textContent = 0;
    } else {
        const wordsArray = cleanedText.split(/\s+/);
        wordCount.textContent = wordsArray.length;
    }
});