
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Obteniendo codigo del repositorio...'
                checkout scm
            }
        }

        stage('Backend Unit Tests') {
            steps {
                echo 'Ejecutando pruebas unitarias del Backend...'

                dir('backend') {
                    sh 'npm ci'
                    sh 'npm test -- --runInBand'
                }
            }
        }

        stage('Frontend Unit Tests') {
            steps {
                echo 'Ejecutando pruebas unitarias del Frontend...'

                dir('frontend') {
                    sh 'npm ci'
                    sh 'npm test -- --watch=false --browsers=ChromeHeadlessNoSandbox'
                }
            }
        }

        stage('Validate Docker Compose') {
            steps {
                echo 'Validando configuracion de Docker Compose...'
                sh 'docker compose config -q'
            }
        }

        stage('Build Frontend and Backend') {
            steps {
                echo 'Construyendo imagen Docker del Frontend y Backend...'

                sh 'docker compose build --progress=plain frontend backend'
            }
        }

        stage('Verify Docker Images') {
            steps {
                echo 'Verificando las imagenes construidas...'

                sh 'docker image inspect parkcontrol-frontend:latest'
                sh 'docker image inspect parkcontrol-backend:latest'

                sh 'docker images'
            }
        }
    }

    post {
        success {
            echo 'Pruebas unitarias superadas e imagenes Docker construidas correctamente.'
        }

        failure {
            echo 'El proceso ha fallado. Revisar Console Output.'
        }

        always {
            echo 'Finalizando ejecucion del Pipeline.'
        }
    }
}
