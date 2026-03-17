import React from "react";

function Background() {
  return (
    <div className="fixed z-[2] w-full h-screen">
      <div className="absolute top-[2%] w-full py-10 flex justify-center text-zinc-900 font-semibold">
        Documents.
      </div>
      <h1 className="absolute bottom-1/2 left-1/2 text-[15vw] -translate-x-[50%] -translate-y-[-50%] text-zinc-900 font-semibold">
        Docs.
      </h1>
    </div>
  );
}

export default Background;
