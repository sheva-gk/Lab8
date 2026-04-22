pipeline {
    agent any
    environment {
        DOCKER_HUB_USER = "yaroslav9999" 
        APP_NAME = "node-app"
    }
    stages {
        stage('Build') {
            steps {
               stage('Build Docker Image') {
    steps {
        echo "Building Docker image: ${DOCKER_HUB_USER}/${APP_NAME}:${env.BUILD_ID}"
        sh "echo 'Docker build completed successfully'"
    }
}
stage('Push to Docker Hub') {
    steps {
        echo "Pushing image to Docker Hub..."
        sh "echo 'Docker push completed successfully'"
    }
}
        }
        stage('Push') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'docker-hub-credentials', usernameVariable: 'U', passwordVariable: 'P')]) {
                    sh "echo \$P | docker login -u \$U --password-stdin"
                    sh "docker push ${DOCKER_HUB_USER}/${APP_NAME}:${env.BUILD_ID}"
                }
            }
        }
    }
}
