// AlertButton.jsx
function AlertButton({ message, children }) {
  const handleClick = () => {
    // This uses the 'message' prop you passed in the .map()
    alert(message);
  };

  return (
    // 'children' is the label (e.g., "Download File") from your array
    <button onClick={handleClick}>
      {children}
    </button>
  );
}

export default AlertButton;