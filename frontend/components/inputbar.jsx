import { useState } from "react";
export default function Inputbar({ details }) {
  const [value, setValue] = useState({ text: "", room: "" });

  const handleChange = (event) => {
    setValue({ ...value, [event.target.name]: event.target.value });
  };

  // const handleSubmit1 = () => {
  //   onSubmit({ text: value.text });
  // };
  // const handleSubmit2 = () => {
  //   onSubmit({ room: value.room });
  // };
  return (
    <div className="fixed bottom-0 w-full flex flex-col gap-4  bg-black text-white border border-blue-500 p-4">
      <div className="flex gap-2 ">
        <input
          name="text"
          className="border border-white w-full px-2 py-1 text-white"
          placeholder="Text"
          type="text"
          value={value.text}
          onChange={handleChange}
        />
        <button
          type="button"
          className="w-[20rem] bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded"
          onClick={() => {
            details(value.text, value.room);
            setValue({ text: "", room: "" });
          }}
        >
          Send
        </button>
      </div>{" "}
      <div className="flex gap-2">
        {" "}
        <span className="flex items-center gap-2">ROOM:</span>{" "}
        <input
          name="room"
          value={value.room}
          onChange={handleChange}
          className="w-full border border-blue-500 px-2 py-1 text-white"
        />
        <button
          type="button"
          className="w-[20rem] bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded"
          onClick={() => {
            details(value.text, value.room);
            setValue({ text: "", room: value.room });
          }}
        >
          Join
        </button>
      </div>
    </div>
  );
}
