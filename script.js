//Formatting

const formatters ={
    javascript: (code) => {
        let formatted = code;
        formatted = formatted.replace(/\s*{\s*/g, ' {\n    ');
        formatted = formatted.replace(/\s*{\s*/g, ' \n}\n  ');
        formatted = formatted.replace(/;/g, ' ;\n    ');
        formatted = formatted.replace(/,/g, ' ,\n    ');
        formatted = formatted.replace(/\n*{\s*/g, ' \n     ');
        return formatted.trim(); 
    },

    python: (code) => {
        let formatted = code;
        formatted = formatted.replace(/:s*/g, ':\n');
        formatted = formatted.replace(/\n\s*\n/g, '\n');
        return formatted.trim();
    },

    java:(code) => {
        let formatted = code;
        formatted = formatted.replace(/\s*{\s*/g, ' {\n    ');
        formatted = formatted.replace(/\s*{\s*/g, ' \n}\n  ');
        formatted = formatted.replace(/;/g, ' ;\n    ');
        formatted = formatted.replace(/\n\s*\n/g, ' ,\n    ');
        return formatted.trim();
    }
};


// DOM

const inputCode = document.getElementById('input-code');
const outputCode = document.getElementById('outputCode');
const languageSelect= document.getElementById('languageSelect');
const formatBtn= document.getElementById('formatBtn');
const copyBtn= document.getElementById('copyBtn');
const sessionId= document.getElementById('sessionId');
const userCount= document.getElementById('userCount');

// Session ID

const generateSessionId = () => {
    return 'session-' + Math.random().toString(36).substring(2, 9);
};


let currentSession = generateSessionId();
sessionId.textContent = currentSession;



const formatCode = () => {
    const code = inputCode.value;
    const lanaguage = languageSelect.value;

    if (!code.trim()) {
        outputCode.querySelector('code').textContent = 'No code to format';
        return;
    }

const formatter = formatters[language];
const formattedCode = formatter(code);
outputCode.querySelector('code').textContent = formattedCode;

localStorage.setItem('sharedCode', JSON.stringify({
    code: formattedCode,
    language: language,
    timestamp: Date.now()
}));
};

inputCode.addEventListener('input', () => {
    formatCode();
});

formatBtn.addEventListener('click', formatCode);

copyBtn.addEventListener('click', () => {
    const formattedText = otputuCode.querySelector('code').textContent;

    if (!formattedText   || formattedText === 'No code to format') {
    alert('No formatted code to copy');
    return;
}

navigator.clipboard.writeText(formattedText).then (() => {
    copyBtn.textContent = 'Copied!';
    copyBtn.style.background = '#218838';

    setTimeout(() =>{
        copyBtn.textContent = 'Copy Formatted Codee';
        copyBtn.style.background = '#28a745';
}, 2000);

}).catch(err => {
    alert('Failed to copy code');
});

});

languageSelect.addEventListener('change', formatCode);


const checkForUpdates = () => {
    const stored = localStorage.getItem('sharedCode');
    if (stored) {
        try {
            const data = JSON.parse(stored);
            const timeDiff = Date.now() - data.timestamp;

            if (timeDiff < 5000 && data.code !== outputCode.querySelector('code').textContent) {
                outputCode.querySelector('code').textContent = data.code;
                languageSelect.value = data.language;
            }
        } catch (e) {
            console.error('Error parsing stored code:', e);
        }
        }
    };

setInterval(checkForUpdates, 2000);

setInterval (() => {
    const randomUsers = Math.floor(Math.random() *3) + 1;
    userCount.textContent = randomUsers;
}, 5000);

if(inputCode.value.trim()) {
    formatCode();
}
