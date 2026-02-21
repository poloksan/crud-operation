import { useState, useEffect } from "react";
import { deletePosts, getPosts } from "../utils/PostApi";
import { Form } from "./Form";

export default function UseGetMethod() {
    // variable for store the data
    const [postData, setPostData] = useState([]);

    // get and show the api data
    useEffect(() => {
        const getPostData = async () => {
            try {
                const response = await getPosts();
                setPostData(response.data);
            } catch (error) {
                console.error(error);
            }
        };
        getPostData();
    }, []);

    // delete the api data
    // const handleDeletePost = async (id) => {
    //     try {
    //         const res = await deletePosts(id);
    //         if (res.status >= 200 && res.status < 300) {
    //             const updatedPosts = postData.filter(
    //                 (currentPost) => currentPost.id !== id,
    //             );
    //             setPostData(updatedPosts);
    //         }
    //     } catch (error) {
    //         console.error(error);
    //     }
    // };

    //

    const handleDeletePosts = async (id) => {
        const response = await deletePosts(id);
        console.log(id);
        console.log(response);
    };

    return (
        <>
            <section className="grid place-items-center mt-10">
                <Form />
            </section>

            <section>
                <ul className="p-10 font-sans grid grid-cols-3 gap-10 place-items-center">
                    {postData.slice(0, 10).map((post, i) => {
                        return (
                            <li key={post.id}>
                                <div className="max-w-110 min-h-80 border-l-4 bg-gray-700 p-7 flex flex-col items-start justify-between rounded-lg">
                                    {/* text */}
                                    <div>
                                        <h1 className="text-yellow-500 font-bold text-2xl">
                                            ~ {i + 1}
                                        </h1>
                                        <h3 className="font-semibold text-lg mb-4">
                                            <span className="text-cyan-300">
                                                Title:
                                            </span>{" "}
                                            {post.title}
                                        </h3>
                                        <p>
                                            <span className="text-base font-semibold leading-5 text-emerald-400">
                                                News:{" "}
                                            </span>
                                            {post.body}
                                        </p>
                                    </div>

                                    {/* button */}
                                    <div className="flex items-center gap-4">
                                        <button
                                            type="button"
                                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDeletePosts(post.id)
                                            }
                                            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </>
    );
}
