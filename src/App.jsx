import Header from "./Header";
import LoginCompo, {
  Profile,
  Setting,
  userKey,
} from "./components/login_compo";
import ToDo from "./components/todo_compo";
import Variable from "./components/variable_compo";
import EventFuncation from "./components/event_funcation_compo";
import State from "./components/state_compo";
import UserToggle from "./components/user_toggle_compo";

function App() {
  return (
    <div>
      <State />
      <UserToggle />
      {/* <Variable /> */}
      {/* <EventFuncation /> */}
      {/* <LoginCompo /> */}
      {/* <Profile />
      <Setting /> */}
      {/* <h1>{userKey}</h1> */}
      {/* <h1>Hello Vite + React! { sum()}</h1>
      <h1>React!</h1> */}
      {/* <Fruit />
      <Colors /> */}
    </div>
  );
}

function Fruit() {
  return (
    <div>
      <h2>Fruit Component</h2>
    </div>
  );
}

function Colors() {
  return (
    <div>
      <h2>Green Colors</h2>
    </div>
  );
}
function sum() {
  return 2 + 2;
}

export default App;
