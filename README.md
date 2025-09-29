# MERN App Foundation

This project is a starter template for a MERN (MongoDB, Express, React, Node.js) application.

## Structure
- `/server` — Node.js + Express backend
- `/client` — React frontend

## Getting Started

### Backend
1. Open a terminal in the `server` directory.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the backend server with nodemon.

### Frontend
1. Open a terminal in the `client` directory.
2. Run `npm install` to install dependencies.
3. Run `npm start` to start the React development server.

---


---

## Integrating TensorFlow.js QnA Model (Backend)

TensorFlow.js Natural Language Question Answering model in your backend:

1. Open a terminal in the `server` directory.
2. Try installing the required packages:
	 ```
	 npm install @tensorflow-models/qna @tensorflow/tfjs-node
	 ```
3. If you get a self-signed certificate error, try the following workarounds:
	 - Temporarily disable strict SSL (not for production):
		 ```
		 npm config set strict-ssl false
		 npm install @tensorflow-models/qna @tensorflow/tfjs-node
		 ```
	 - Or, set the environment variable (not for production):
		 ```
		 set NODE_TLS_REJECT_UNAUTHORIZED=0
		 npm install @tensorflow-models/qna @tensorflow/tfjs-node
		 ```


If installation succeeds, you can then update your backend code to use the QnA model for question answering.
