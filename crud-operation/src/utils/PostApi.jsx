import axios from "axios";

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
});

// use get method
export const getPosts = () => {
    return api.get("/posts");
};

// use delete method
// export const deletePosts = (id) => {
//     return api.delete(`/posts/${id}`);
// };

// use post method
export const createPosts = (addPost) => {
    return api.post("/posts", addPost);
};

export const deletePosts = (id) => {
    return api.delete(`/posts/${id}`);
};
