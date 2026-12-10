module.exports = {
    testEnvironment: 'node',

    testMatch: [
        '**/tests/**/*.test.js'
    ],

    collectCoverageFrom: [
        'src/**/*.js',
        '!src/server.js'
    ],

    coverageDirectory: 'coverage',

    coverageReporters: [
        'text',
        'html',
        'lcov'
    ],

    coverageThreshold: {
    global: {
        branches: 100,
        functions: 100,
        lines: 100,
        statements: 100
    }
}
};