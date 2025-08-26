import { useState, useEffect } from "react";

const messages = [
  "Altamente personalizável",
  "Fácil de customizar",
  "Feito para todos",
];

export default function Typewriter() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (subIndex === messages[index].length + 1 && !deleting) {
      const timeout = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % messages.length);
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (deleting ? -1 : 1));
      },
      deleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  useEffect(() => {
    const timeout = setInterval(() => setBlink((prev) => !prev), 500);
    return () => clearInterval(timeout);
  }, []);

  return (
    <div className="border-2 rounded-2xl border-pink-600 p-4 inline-block md:min-w-[83ch] min-w-[37ch] text-center">
      <span className="md:text-5xl text-3xl SFBold">
        {messages[index].substring(0, subIndex)}
        <span
          className={`${
            blink ? "opacity-100" : "opacity-0"
          } inline-block w-[2px] bg-black ml-1`}
        >
          &nbsp;
        </span>
      </span>
    </div>
  );
}
