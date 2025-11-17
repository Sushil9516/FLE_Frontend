Companies Directory - Technical Assessment

This is a full-stack MERN (MongoDB, Express, React, Node.js) application built as a technical assessment. It uses Redux Toolkit (RTK Query) for state management and data fetching, and Tailwind CSS for styling.

Project Structure

/backend: The Node.js / Express.js server and API.

/frontend: The React.js client application.

How to Run

Prerequisites

Node.js (v18+)

MongoDB (A local instance or a cloud-hosted URI, e.g., from MongoDB Atlas)

1. Backend Setup

Navigate to the backend folder:

cd backend

Install dependencies:

npm install

Set up environment variables:
Create a .env file in the /backend directory by copying the .env.example:

cp .env.example .env

Edit the .env file and add your MongoDB connection string:

PORT=5001
MONGO_URI=your_mongodb_connection_string

Run the backend server:

npm run dev

The server will start on http://localhost:5001.

(Optional) Seed the database:
To populate the database with dummy data, make a POST request to the seed endpoint (e.g., using Postman or curl):

curl -X POST http://localhost:5001/api/companies/seed

This will add 30 sample companies to your database.

2. Frontend Setup

Navigate to the frontend folder:

cd frontend

Install dependencies:

npm install

Run the frontend development server:

npm run dev

The React app will start on http://localhost:5173 (or another port if 5173 is busy) and will connect to your backend API.

Features Implemented

MERN Stack: Full backend with MongoDB, Express, and Node.js.

React Frontend: Built with React and Vite.

State Management: Redux Toolkit (RTK) with RTK Query for all API interactions, handling loading, error, and caching states automatically.

Filtering:

Filter by Name (debounced search)

Filter by Industry (dropdown)

Filter by Location (dropdown)

Sorting: Sort by Name (Ascending/Descending).

Pagination: Full pagination controls.

Styling: Responsive design using Tailwind CSS.

API: Backend API supports filtering, sorting, and pagination.
