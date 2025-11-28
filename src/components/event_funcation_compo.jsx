const fruit = (name) => {
  alert("Fruit name is " + name);
};

function EventFuncation() {
  function handleClick() {
    alert("Button clicked!");
  }

  // const fruit = (name) => {
  //   alert("Fruit name is " + name);
  // }

  return (
    <div>
      <h1>Event and funcation call</h1>
      <button onClick={handleClick}>Click Me</button>
      <br />
      <button onClick={() => fruit("apple")}>Apple</button>
      <button onClick={() => fruit("orange")}>Orange</button>
    </div>
  );
}

export default EventFuncation;
