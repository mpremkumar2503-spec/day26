// What is the purpose of useEffect in React?

// useEffect is used to perform side effects in React components.

// Side effects are operations like:

// API calls

// DOM updates

// event listeners

// timers

// subscriptions

// Example:

useEffect(() => {
  fetch("/api/users")
    .then(res => res.json())
    .then(data => setUsers(data));
}, []);


// Here useEffect runs after the component renders