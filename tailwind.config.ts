module.exports = {
    theme: {
        extend: {
            keyframes: {
                'ai-leak': {
                    '0%, 100%': { transform: 'translate(0, 0) rotate(0deg) scale(1)' },
                    '33%': { transform: 'translate(40px, -30px) rotate(5deg) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 50px) rotate(-3deg) scale(0.95)' },
                },
            },
            animation: {
                'ai-leak': 'ai-leak 15s ease-in-out infinite',
            },
            boxShadow: {
                'inner-blue': 'inset 0 1px 1px 0 rgba(59, 130, 246, 0.15), inset 0 -1px 1px 0 rgba(59, 130, 246, 0.05)',
            }
        },
    },
}