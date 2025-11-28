function Variable() {
  const name = "Nabeel";
  const userObject = "User Object Example";
  let imageUrl =
    "https://images.newscientist.com/wp-content/uploads/2025/10/22103513/SEI_270442304.jpg?width=837";
  const userarry = "User Array Example";
  const userArry = ["Nabeel", "Jameel", "Sameer", "Ameer"];
  const userobject = {
    firstName: "Nabeel",
    lastName: "Mansoori",
    age: 24,
    email: "nabeelmansoori28@gmail.com",
  };

  return (
    <div>
      <h1>variable use with curly braces</h1>
      <h1>{name}</h1>
      <h2>{userObject}</h2>
      <h2>{userobject.email}</h2>
      <h1>{userarry}</h1>
      <h2>{userArry[2]}</h2>
      <input type="text" value={name} id={name} readOnly />
      <br />
      <img src={imageUrl} />
    </div>
  );
}

export default Variable;
