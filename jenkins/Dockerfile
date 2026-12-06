
FROM jenkins/jenkins:lts

USER root

# Configurar repositorio oficial de Docker
RUN apt-get update && \
    apt-get install -y ca-certificates curl && \
    install -m 0755 -d /etc/apt/keyrings && \
    curl -fsSL https://download.docker.com/linux/debian/gpg \
      -o /etc/apt/keyrings/docker.asc && \
    chmod a+r /etc/apt/keyrings/docker.asc && \
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
      > /etc/apt/sources.list.d/docker.list && \
    apt-get update && \
    apt-get install -y \
      docker-ce-cli \
      docker-compose-plugin \
      nodejs \
      npm \
      chromium && \
    rm -rf /var/lib/apt/lists/*

# Configurar Chromium para Karma
ENV CHROME_BIN=/usr/bin/chromium

# Permitir acceso al socket Docker
RUN usermod -aG root jenkins

USER jenkins
