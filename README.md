# Finance Tracker Application

The project is about the application that inputs the user data to database when user signup and authenticate the user when they login from the login page. Next feature is input the transactions which is input the expenses and income and display the same on logged in dashboard. The calculations are made to show how much is saved and so on.

## Table of Contents

- List of Headings
- What I am going to create

# Features

- List of features
- Login is one of them
- ....

# Technologies used

- Node, React,
- React router, Toastify, react-bootstrap
- JWT Authentication and Axios helpers for Client request
- express server, run database connection, response UI,
- mongoose for models, schema and connection,
- bcryptjs for password encrypt

# Installation

Dependencies

npm library packages and Installs - Product Dependencies:

`npm install express
npm install mongoose
npm install cors
npm install bcryptjs
npm install jsonwebtoken`

## Dev Dependencies:

nodemon
dotenv
ft_api$ npm install nodemon dotenv ---save-dev

Documentation for API call
rest.http
VScode Extension : Rest Client

## Folder Structure

## ft_api

|
models
routers
schema
config
|
mongodbConfig.js
util
bcrypt.js
jwt.js

Files
server.js
package.json
.env
.gitignore

## ft_client

|
src
app.jsx
app.css
pages
| Login.jsx
signup.jsx
components
|
CustomInput.jsx
FinancialTips.jsx
SigninForm.jsx
SignupForm.jsx
helpers
axios-Helpers.js

.env
.gitignore

# Usage
- The MONGO Database must be running whether local or cloud.
`sudo systemctl start mongod
sudo systemctl status mongod`
- The .env file or node command on package.json should provide URL of the Database 
to Connect

- The Backend server api must be running 
`npm run dev`
- The Frontend Client server  must be running 
`npm run dev
`
`sudo systemctl start mongod

npm run dev
node server.js`

# API Endpoints

Request:

- URL: `/api/v1/users/login`
  This endpoint is used for authenticating a user by sending their email/username and password.

### Post new User

POST http://localhost:8000/api/v1/users
Content-Type: application/json

- Body:
  {
  "name": "Nawaraj",
  "email": "is@com.com",
  "password": "asas"
  }

- Response:
- Success (200)
  {
  "message": "Login successful"
  "user": "User Info {} with token
  }
- Error (401) - Invalid credentials:
  {
  "error": "Invalid email or password"
  }
- Error (500) - Server error:
  {
  "error": "An error occured while processing the request"
  }

# Environment Variables

Create a .env file in the root of the project

### JWT secret

JWT_SECRET=Your_jwt_secret

### Token expiration date (e.g. '1h', '7d')

JWT_EXPIRES_IN=1h

### Transactions

### Login user

POST http://localhost:8000/api/v1/users/login
Content-Type: application/json

{
"email": "kis@com.com",
"password": "aksas"
}

## Jwt token is used for Authentication using email address

We import the jwt into User Router and then we invoke the
signJWt to create the jwt, so, we need to pass email address obj into that
function...Next stage is to store it in database.

Jwt token sent to client is stored there, on subsequent login the jwt is
sent to Server, which server verifies to know if client jwt is not expired
or authentication can happen or not.

## Authorization
Pass the jwt token as authorization header from Rest Client to the API  GET endpoint, from there
then, get user info  and send it back to Client
middlewares
|` authMiddlewares.js`
`jwt.js = verifyToken()
routers -- userRouter.js` // user profile
