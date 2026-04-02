(function () {
    'use strict';

    function getBeautifyOptions() {
        const indentCharValue = document.getElementById('indentChar').value;

        return {
            indent_size: Number(document.getElementById('indentSize').value),
            indent_char: indentCharValue === '\\t' ? '\t' : ' ',
            preserve_newlines: document.getElementById('preserveNewlines').checked,
            max_preserve_newlines: Number(document.getElementById('maxPreserveNewlines').value),
            wrap_line_length: Number(document.getElementById('wrapLineLength').value),
            brace_style: document.getElementById('braceStyle').value,
            end_with_newline: document.getElementById('endWithNewline').value === 'true',
            space_in_empty_paren: document.getElementById('spaceInEmptyParen').checked,
            jslint_happy: false,
            keep_array_indentation: document.getElementById('keepArrayIndentation').checked,
            space_after_anon_function: document.getElementById('spaceAfterAnonFunction').checked,
            unescape_strings: false,
            e4x: true,
            comma_first: false,
            operator_position: 'before-newline'
        };
    }

    function beautifyJavaScript(inputCode) {
        if (!window.js_beautify) {
            throw new Error('Beautifier library failed to load.');
        }

        return window.js_beautify(inputCode, getBeautifyOptions());
    }

    window.BeautifierEngine = {
        beautifyJavaScript,
        getBeautifyOptions
    };
})();
