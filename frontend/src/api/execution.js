// Mock execution so the editor UI is fully testable before the
// Django + Celery + Docker execution pipeline exists.
export async function runCodeMock({ language, code, stdin }) {
    await new Promise((resolve) => setTimeout(resolve, 600))

    if (!code.trim()) {
        return { stdout: '', stderr: 'No code to run.' }
    }

    const mockOutput =
        language === 'python'
            ? 'hello, world\n\n[mock output — backend not connected yet]'
            : 'hello, world\n\n[mock output — backend not connected yet]'

    return { stdout: mockOutput, stderr: '' }
}

// Real implementation — swap in once POST /api/execute/ exists.
export async function runCode({ language, code, stdin }) {
    const res = await fetch('/api/execute/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, code, stdin }),
    })

    if (!res.ok) {
        throw new Error(`Execution request failed: ${res.status}`)
    }

    return res.json()
}