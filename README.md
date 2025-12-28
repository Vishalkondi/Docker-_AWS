# AWS Docker Demo 🚀

A minimal **Node.js API** containerized using **Docker** and deployed on **AWS EC2 (Ubuntu Linux)**.

---

## 📁 Project Structure

```
aws-docker-demo/
├── server.js
├── package.json
├── Dockerfile
├── .dockerignore
└── README.md
```

---

## 🛠 Tech Stack

* **Backend:** Node.js, Express.js
* **Containerization:** Docker
* **Cloud:** AWS EC2 (Ubuntu)

---

## ⚡ Local Setup & Run

### 1. Install dependencies

```bash
npm install
```

### 2. Build Docker image

```bash
docker build -t aws-docker-demo .
```

### 3. Run container

```bash
docker run -d -p 4000:3000 --name app aws-docker-demo
```

### 4. Test API

```
http://localhost:4000
```

or

```bash
curl http://localhost:4000
```

### 5. Stop container

```bash
docker stop app
docker rm app
```

---

## ☁ AWS EC2 Deployment

### 1. SSH into EC2

```bash
ssh -i "path-to-key.pem" ubuntu@<EC2_PUBLIC_IP>
```

### 2. Install Docker on Ubuntu

```bash
sudo apt update -y
sudo apt install docker.io -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker ubuntu
newgrp docker
docker --version
```

### 3. Upload project to EC2

```bash
scp -i "path-to-key.pem" -r aws-docker-demo ubuntu@<EC2_PUBLIC_IP>:/home/ubuntu/
```

### 4. Build image on EC2

```bash
cd /home/ubuntu/aws-docker-demo
docker build -t aws-docker-demo .
```

### 5. Run container on AWS

```bash
docker run -d -p 4000:3000 --name app aws-docker-demo
```

### 6. Verify

```bash
docker ps
docker logs -f app
```

### 7. Access API in browser

```
http://<EC2_PUBLIC_IP>:4000
```

---

## 🧠 What You Learned

* Writing Dockerfile
* Building Docker images
* Running containers with port mapping
* Deploying on AWS EC2 using SSH and SCP

---

## 📌 Notes

* Replace `<EC2_PUBLIC_IP>` with your actual public IP.
* Keep your `.pem` key on your **local machine**.
* Security group port must match your Docker exposed port.

---

## ✍ Author

**Vishal Kondi**

---

Happy Dockerizing & deploying! 🐳☁
Let’s build more next. 🔥
