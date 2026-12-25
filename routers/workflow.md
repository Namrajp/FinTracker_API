# Developer Workflow

This document explains step by step guide for developer to develop a solution or a feature.

# Features


## Logout

1. On Logout click, delete `accessJWT` TOKEN from the `localStorage`
2. Reset user object from the state
2. Redirect user to login page

## Auto-Login

    - check if `accessJWT` exit, if so, call getUser api to get user, else do nothing.
    - mount user in the state
    - redirect to dashboard
## Transaction API
1. Create basic controller and add auth Middleware
2. Receive data and userId
3. Create model to insert transaction
4. Response message