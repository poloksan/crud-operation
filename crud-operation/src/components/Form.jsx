import { useState } from "react";

export const Form = () => {
    const [addData, setAddData] = useState({
        title: "",
        body: "",
    });

    const handleChangeData = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setAddData((previousData) => {
            return {
                ...previousData,
                [name]: value,
            };
        });
    };
    return (
        <div>
            <form className="space-x-4 border border-gray-500 p-5 rounded-lg">
                <input
                    type="text"
                    autoComplete="off"
                    id="title"
                    name="title"
                    value={addData.title}
                    onChange={handleChangeData}
                    placeholder="Title..."
                    className="bg-gray-700 px-3 py-2 outline-none rounded-sm"
                />
                <input
                    type="text"
                    autoComplete="off"
                    id="boyd"
                    name="body"
                    value={addData.body}
                    onChange={handleChangeData}
                    placeholder="News..."
                    className="bg-gray-700 px-3 py-2 outline-none rounded-sm"
                />
                <button
                    type="button"
                    className="bg-green-700 hover:bg-green-500 px-6 py-2 rounded-sm uppercase font-semibold"
                >
                    add
                </button>
            </form>
        </div>
    );
};
