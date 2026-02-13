/**
 * Editor Utility - Handles data sanitization and PDF to HTML conversion.
 */

export const EditorTool = {
    /**
     * Cleans text pasted from PDF datasheets.
     * Converts bullet marks (•) into semantic HTML lists.
     */
    sanitizeTechnicalDescription(inputHtml) {
        let cleaned = inputHtml.replace(/•\s?([^\n<]+)/g, '<li>$1</li>');
        return `<ul>${cleaned}</ul>`;
    },

    /**
     * Triggers a download of the modified JS/JSON bundle.
     */
    exportBundle(dataObject) {
        const content = `const BUNDLE = ${JSON.stringify(dataObject, null, 4)};`;
        const blob = new Blob([content], { type: 'text/javascript' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'technical_data_bundle.js';
        a.click();
    }
};
