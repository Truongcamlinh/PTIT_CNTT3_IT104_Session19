import React from 'react'

function Ex06() {
  const [lastKey, setLastKey] = React.useState<string>("Chưa nhấn phím nào");
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setLastKey(e.key);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []); return (
    <div>
      <p>Last key pressed: {lastKey}</p>
    </div>
  )
}

export default Ex06
