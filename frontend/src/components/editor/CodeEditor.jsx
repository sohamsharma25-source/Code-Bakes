import Editor from '@monaco-editor/react'

// Thin wrapper around Monaco so the rest of the app never touches
// @monaco-editor/react directly — keeps editor config in one place.
export default function CodeEditor({ language, value, onChange }) {
    return (
        <Editor
            height="100%"
            language={language}
            value={value}
            onChange={(val) => onChange(val ?? '')}
            theme="codelearn-dark"
            beforeMount={(monaco) => {
                monaco.editor.defineTheme('codelearn-dark', {
                    base: 'vs-dark',
                    inherit: true,
                    rules: [],
                    colors: {
                        'editor.background': '#0b0e14',
                        'editor.lineHighlightBackground': '#131720',
                        'editorLineNumber.foreground': '#3a4155',
                        'editorLineNumber.activeForeground': '#ffb454',
                        'editor.selectionBackground': '#ffb45426',
                        'editorCursor.foreground': '#ffb454',
                    },
                })
            }}
            options={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 13,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 16 },
                tabSize: 4,
            }}
        />
    )
}