# MERN Stack Agent & List Distribution App

This is a full-stack web application built using the MERN (MongoDB, Express.js, React.js, Node.js) stack. The application allows a pre-registered admin to log in, create and manage agents, and upload a CSV or XLSX file containing a list of items. These items are then automatically and sequentially distributed among the first 5 agents in the system.

***

## Features

-   **Admin Authentication:** Secure login for a pre-registered admin user using JSON Web Tokens (JWT).
-   **Agent Management:** A dashboard interface for the admin to create new agents.
-   **File Upload:** Functionality to upload `.csv` and `.xlsx` files with contact lists.
-   **Automated Distribution:** The uploaded list is automatically distributed item by item among 5 agents.
-   **Dynamic Display:** The frontend, built with React, dynamically fetches and displays the distributed lists, grouped by each assigned agent.

***

## Tech Stack

-   **Frontend:** React.js
-   **Backend:** Node.js, Express.js
-   **Database:** MongoDB with Mongoose
-   **Authentication:** `jsonwebtoken` for JWT & `bcryptjs` for password hashing
-   **File Handling:** `multer` for file uploads, `csv-parser` and `xlsx` for parsing

***

## Setup and Installation

### Prerequisites

-   Node.js (v14 or higher)
-   npm (Node Package Manager)
-   MongoDB (A running instance. A free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) is recommended.)

### Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create an environment file:** Create a file named `.env` in the `backend` directory and add the following variables, replacing the placeholder values with your actual credentials.
    ```env
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=a_very_long_and_secure_secret_key_for_jwt
    PORT=5000
    ```

### Frontend Setup

1.  **Navigate to the frontend directory from the root folder:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

***

## Execution Instructions

You must run both the backend and frontend servers simultaneously in two separate terminals.

### 1. Run the Backend Server

-   **Directory:** `backend/`
-   **Command:**
    ```bash
    node index.js
    ```
-   The server will start on `http://localhost:5000`.

### 2. Run the Frontend Server

-   **Directory:** `frontend/`
-   **Command:**
    ```bash
    npm start
    ```
-   The application will automatically open in your browser at `http://localhost:3000`.

**Important First Step:** Before you can log in, you must create an admin user. Use an API client (like Postman or Thunder Client) to send a one-time `POST` request to `http://localhost:5000/api/auth/register` with a JSON body containing your desired `email` and `password`.