pipeline {
    agent any

    parameters {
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
            }
        }

        stage('Type check') {
            steps {
                bat 'npm run verify'
            }
        }

        stage('Run Petstore API tests') {
            steps {
                bat 'npm test'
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
            archiveArtifacts artifacts: 'allure-results/**,playwright-report/**,test-results/**', allowEmptyArchive: true

            // Requires the Jenkins Allure plugin.
            script {
                if (fileExists('allure-results')) {
                    allure includeProperties: false, jdk: '', results: [[path: 'allure-results']]
                }
            }
        }
    }
}
