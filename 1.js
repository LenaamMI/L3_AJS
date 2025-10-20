//1

const https = require("https");
function getDataWithCallback(url, callback) {
    https.get(url, (res) => {
        let data = "";

        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
            try {
                const json = JSON.parse(data);
                callback(null, json);
            } catch (err) {
                callback(err);
            }
        });
    }).on("error", (err) => callback(err));
}

//2 a) i)
function getSortedPostsByTitleLength(callback) {
    getDataWithCallback("https://jsonplaceholder.typicode.com/posts", (err, posts) => {
        if (err) return callback(err);
        const sorted = posts.sort((a, b) => b.title.length - a.title.length);
        callback(null, sorted);
    });
}

// ii)
function getSortedCommentsByName(callback) {
    getDataWithCallback("https://jsonplaceholder.typicode.com/comments", (err, comments) => {
        if (err) return callback(err);
        const sorted = comments.sort((a, b) => a.name.localeCompare(b.name));
        callback(null, sorted);
    });
}


// b)

function getDataWithPromise(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = "";

            res.on("data", (chunk) => (data += chunk));
            res.on("end", () => {
                try {
                    resolve(JSON.parse(data));
                } catch (err) {
                    reject(err);
                }
            });
        }).on("error", (err) => reject(err));
    });
}

// b) /users 
function getFilteredUsers() {
    return getDataWithPromise("https://jsonplaceholder.typicode.com/users")
        .then(users =>
            users.map(({ id, name, username, email, phone }) => ({
                id,
                name,
                username,
                email,
                phone
            }))
        );
}

// b) /todos 
function getUncompletedTodos() {
    return getDataWithPromise("https://jsonplaceholder.typicode.com/todos")
        .then(todos => todos.filter(todo => !todo.completed));
}


//c)

async function getDataAsync(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Network error");
    return response.json();
}

// /posts 
async function getSortedPostsByTitleLengthAsync() {
    const posts = await getDataAsync("https://jsonplaceholder.typicode.com/posts");
    return posts.sort((a, b) => b.title.length - a.title.length);
}

// /comments 
async function getSortedCommentsByNameAsync() {
    const comments = await getDataAsync("https://jsonplaceholder.typicode.com/comments");
    return comments.sort((a, b) => a.name.localeCompare(b.name));
}

// /users
async function getFilteredUsersAsync() {
    const users = await getDataAsync("https://jsonplaceholder.typicode.com/users");
    return users.map(({ id, name, username, email, phone }) => ({
        id,
        name,
        username,
        email,
        phone
    }));
}

// /todos 
async function getUncompletedTodosAsync() {
    const todos = await getDataAsync("https://jsonplaceholder.typicode.com/todos");
    return todos.filter(todo => !todo.completed);
}


getSortedPostsByTitleLength((err, data) => {
    if (err) return console.error("Ошибка (posts):", err);
    console.log("CALLBACK posts:", data.slice(0, 3));
});

getSortedCommentsByName((err, data) => {
    if (err) return console.error("Ошибка (comments):", err);
    console.log("CALLBACK comments:", data.slice(0, 3));
});

getFilteredUsers().then(data => {
    console.log("PROMISE users:", data.slice(0, 3));
});

getUncompletedTodos().then(data => {
    console.log("PROMISE todos:", data.slice(0, 3));
});

(async () => {
    console.log("ASYNC posts:", (await getSortedPostsByTitleLengthAsync()).slice(0, 3));
    console.log("ASYNC comments:", (await getSortedCommentsByNameAsync()).slice(0, 3));
    console.log("ASYNC users:", (await getFilteredUsersAsync()).slice(0, 3));
    console.log("ASYNC todos:", (await getUncompletedTodosAsync()).slice(0, 3));
})();
