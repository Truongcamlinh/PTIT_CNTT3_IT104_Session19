import React, { useRef, useState } from "react";

export default function Ex02() {
 const [value, setValue] = useState("");
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div>
      <h2>Render Counter</h2>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập gì đó..."
      />
      <p>Số lần render: {renderCount.current}</p>
    </div>
  );
}