pipeline {
    agent any

    parameters {
        choice(name: 'TEST_TAG', choices: ['@api', '@pet', '@store', '@user', '@qa', '@ui'], description: 'Playwright test suite tag')
        string(name: 'BASE_URL', defaultValue: 'https://petstore.swagger.io/v2', description: 'Petstore API base URL')
        string(name: 'API_KEY_HEADER', defaultValue: 'api_key', description: 'API key header name')
        string(name: 'API_KEY_VALUE', defaultValue: 'special-key', description: 'Petstore API key value')
    }

    environment {
        CI = 'true'
        BASE_URL = "${params.BASE_URL}"
        API_KEY_HEADER = "${params.API_KEY_HEADER}"
        API_KEY_VALUE = "${params.API_KEY_VALUE}"
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 30, unit: 'MINUTES')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install chromium'
            }
        }

        stage('Type check') {
            steps {
                bat 'npm run verify'
            }
        }

        stage('Run selected Playwright tests') {
            steps {
                bat 'npx rimraf allure-results playwright-report test-results'
                script {
                    if (params.TEST_TAG == '@ui' || params.TEST_TAG == '@qa') {
                        bat 'npx playwright test --grep "%TEST_TAG%" --retries=1'
                    } else {
                        bat 'npx playwright test --grep "%TEST_TAG%" --retries=0'
                    }
                }
            }
        }

        stage('Generate Allure report') {
            steps {
                bat 'npm run report:allure'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'allure-results/**,allure-report/**,playwright-report/**,test-results/**', allowEmptyArchive: true
        }
    }
}
