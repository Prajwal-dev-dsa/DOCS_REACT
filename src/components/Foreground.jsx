import React, { useRef } from "react";
import Cards from "./Cards";

const Foreground = () => {
  const data = [
    {
      desc: "lorem ipsum dolor sit amet",
      fileSize: ".9mb",
      close: 1,
      tag: { isOpen: 1, tagTitle: "Download Now", tagColor: "blue" },
    },
    {
      desc: "lorem ipsum dolor sit amet",
      fileSize: ".9mb",
      close: 1,
      tag: { isOpen: 1, tagTitle: "Download Now", tagColor: "green" },
    },
    {
      desc: "lorem ipsum dolor sit amet",
      fileSize: ".9mb",
      close: 1,
      tag: { isOpen: 0, tagTitle: "Download Now", tagColor: "blue" },
    },
  ];
  const ref = useRef(null);
  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 z-[3] p-5 w-full h-full flex flex-wrap gap-10"
    >
      {data.map((item, idx) => (
        <Cards key={idx} reference={ref} data={item} />
      ))}
    </div>
  );
};

export default Foreground;
