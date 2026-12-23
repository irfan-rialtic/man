import React from "react";

function Technologies({ Icon, Text }) {
  return (
    <div className="py-1 px-2 h-fit border border-cyan-800 bg-white rounded-md text-black text-xs relative cursor-pointer">
      <div className="flex gap-1 flex-row justify-center items-center">
        <img src={Icon} alt={Text} className="w-6" />
        <span>{Text}</span>
      </div>
    </div>
  );
}

export default React.memo(Technologies);
