function ToDo() {
  function calFun() {
    alert("Cal Function from ToDo Component");
  }
  return (
    <div>
      <h1>Nabeel Mansoori</h1>
      <img
        src="https://static.vecteezy.com/system/resources/thumbnails/050/393/628/small/cute-curious-gray-and-white-kitten-in-a-long-shot-photo.jpg"
        alt="nabeel mansoori"
        clasa="avatar"
      ></img>
      <ul>
        <li>Learn React</li>
        <li>Learn Vite</li>
        <li>Learn JavaScript</li>
      </ul>
      <button onClick={calFun}>Click Me</button>
    </div>
  );
}

export default ToDo;
