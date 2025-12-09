import ChatBubble from "../components/chatBubble.jsx";
export default function ChatInterface({ items }) {
  return (
    <>
      <div className="overflow-auto">
        <ul>
          {items.map((item, i) => (
            <li key={i}>
              {" "}
              <ChatBubble text={item.text} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
