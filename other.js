(function () {
    'use strict';

    const inputCode = document.getElementById('inputCode');
    const outputCode = document.getElementById('outputCode');
    const inputStats = document.getElementById('inputStats');
    const outputStats = document.getElementById('outputStats');
    const statusBadge = document.getElementById('statusBadge');

    const beautifyButtons = [
        document.getElementById('beautifyBtnTop'),
        document.getElementById('beautifyBtnBottom')
    ];

    const optionIds = [
        'indentSize',
        'indentChar',
        'maxPreserveNewlines',
        'wrapLineLength',
        'braceStyle',
        'endWithNewline',
        'preserveNewlines',
        'spaceInEmptyParen',
        'spaceAfterAnonFunction',
        'keepArrayIndentation'
    ];

    function setStatus(message, isError) {
        statusBadge.textContent = message;
        statusBadge.classList.toggle('error', Boolean(isError));
    }

    function updateStats() {
        inputStats.textContent = `${inputCode.value.length} characters`;
        outputStats.textContent = `${outputCode.value.length} characters`;
    }

    function beautify() {
        const raw = inputCode.value;

        if (!raw.trim()) {
            outputCode.value = '';
            updateStats();
            setStatus('Waiting for input', false);
            return;
        }

        try {
            const formatted = window.BeautifierEngine.beautifyJavaScript(raw);
            outputCode.value = formatted;
            updateStats();
            setStatus('Beautified successfully', false);
        } catch (error) {
            outputCode.value = '';
            updateStats();
            setStatus(error.message || 'Beautify failed', true);
        }
    }

    function debounce(fn, delay) {
        let timer = null;

        return function debounced() {
            clearTimeout(timer);
            timer = setTimeout(fn, delay);
        };
    }

    async function pasteFromClipboard() {
        try {
            const text = await navigator.clipboard.readText();
            if (text) {
                inputCode.value = text;
                updateStats();
                beautify();
            }
        } catch (error) {
            setStatus('Clipboard access was blocked', true);
        }
    }

    async function copyOutput() {
        if (!outputCode.value.trim()) {
            setStatus('Nothing to copy', true);
            return;
        }

        try {
            await navigator.clipboard.writeText(outputCode.value);
            setStatus('Output copied', false);
        } catch (error) {
            setStatus('Copy failed', true);
        }
    }

    function downloadOutput() {
        if (!outputCode.value.trim()) {
            setStatus('Nothing to download', true);
            return;
        }

        const blob = new Blob([outputCode.value], { type: 'text/javascript;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'beautified-code.js';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        setStatus('Download started', false);
    }

    function clearAll() {
        inputCode.value = '';
        outputCode.value = '';
        updateStats();
        setStatus('Cleared', false);
    }

    function loadSample() {
        inputCode.value = "function app(){const users=[{id:1,name:'Ameen',roles:['admin','reviewer']},{id:2,name:'Sara',roles:['editor']}];users.forEach(function(user){if(user.roles.includes('admin')){console.log('Admin user:',user.name);}else{console.log('Standard user:',user.name);}});const config={theme:'dark',layout:'split-view',features:{copy:true,download:true,livePreview:true}};return config;}app();";
        updateStats();
        beautify();
    }

    const debouncedBeautify = debounce(beautify, 250);

    inputCode.addEventListener('input', function () {
        updateStats();
        debouncedBeautify();
    });

    beautifyButtons.forEach(function (button) {
        button.addEventListener('click', beautify);
    });

    optionIds.forEach(function (id) {
        const element = document.getElementById(id);
        const eventName = element.type === 'checkbox' ? 'change' : 'input';
        element.addEventListener(eventName, beautify);
    });

    document.getElementById('pasteBtn').addEventListener('click', pasteFromClipboard);
    document.getElementById('copyBtn').addEventListener('click', copyOutput);
    document.getElementById('downloadBtn').addEventListener('click', downloadOutput);
    document.getElementById('clearBtn').addEventListener('click', clearAll);
    document.getElementById('sampleBtn').addEventListener('click', loadSample);

    updateStats();
})();
