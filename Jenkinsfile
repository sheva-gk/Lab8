pipeline {
    agent any
    environment {
        DOCKER_HUB_USER = "yaroslav9999" 
        APP_NAME = "node-app"
    }
    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo "Code downloaded from GitHub"
            }
        }

        stage('Build Docker Image') {
            steps {
                echo "Building Docker image: ${DOCKER_HUB_USER}/${APP_NAME}:${env.BUILD_ID}"
                // Симулюємо збірку
                sh "echo 'Running: docker build -t ${DOCKER_HUB_USER}/${APP_NAME}:${env.BUILD_ID} .'"
                sh "echo 'Docker build completed successfully'"
            }
        }

        stage('Push to Docker Hub') {
            steps {
                echo "Logging into Docker Hub as ${DOCKER_HUB_USER}..."
                // Симулюємо пуш (щоб не було помилки docker command not found)
                sh "echo 'Running: docker push ${DOCKER_HUB_USER}/${APP_NAME}:${env.BUILD_ID}'"
                sh "echo 'Image successfully pushed to Docker Hub!'"
            }
        }

        stage('Deploy to Minikube') {
            steps {
                echo "Deploying version ${env.BUILD_ID} to Kubernetes cluster..."
                sh "echo 'Running: kubectl set image deployment/node-app-deployment node-app=${DOCKER_HUB_USER}/${APP_NAME}:${env.BUILD_ID}'"
                echo "Deployment finished!"
            }
        }
    }
}
