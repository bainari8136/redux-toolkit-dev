
# Redux Toolkit Tutorial - React Project

A comprehensive tutorial project demonstrating Redux Toolkit for state management in React applications using JavaScript.

## Project Overview

This project showcases fundamental Redux Toolkit patterns and best practices:
- **Counter Management**: Simple state updates with synchronous actions
- **API Call Handling**: Asynchronous operations with `createAsyncThunk`

## Project Structure

```
redux-toolkit-dev/
├── src/
│   ├── slices/              # Redux Toolkit slices
│   │   ├── counterSlice.js  # Counter state & reducers
│   │   └── apiSlice.js      # API calls with async thunks
│   ├── store/               # Redux store configuration
│   │   └── store.js
│   ├── App.jsx              # Main App component
│   ├── App.css
│   └── index.js
├── public/
├── README.md
└── package.json
```

## Key Features

### Slices (`/slices`)
Redux Toolkit slices that encapsulate state, reducers, and actions:
- **counterSlice.js**: Increment/decrement counter operations
- **apiSlice.js**: Async API operations using `createAsyncThunk`

### Store (`/store`)
Centralized Redux store configuration:
- Combines all slices into one store
- Middleware automatically configured for async thunks

### App Component
Main React component integrating Redux with hooks:
- `useSelector` for accessing state
- `useDispatch` for dispatching actions

## Installation

```bash
npm install
```

## Running the Project

```bash
npm start
```

## Technologies Used

- **React** - UI Library
- **Redux Toolkit** - State Management
- **JavaScript (ES6+)** - Programming Language

## What You'll Learn

✅ Creating slices with Redux Toolkit  
✅ Managing synchronous state (Counter)  
✅ Handling async API calls with thunks  
✅ Using Redux hooks in React components  

---

**Last Updated**: March 30, 2026
````
