/* eslint-disable @typescript-eslint/no-explicit-any */
function ActionButton({ classes, label, action }: any) {
  return (
    <button type="button" className={`text-center ${classes}`} onClick={action}>
      {label}
    </button>
  );
}

export default ActionButton;
