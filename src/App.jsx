import HobbiesList from "./components/HobbiesList";

function App() {
  const myHobbies = ["Reading", "Gaming", "Cooking", "Traveling"];

  return (
    <div>
      <HobbiesList hobbies={myHobbies} />
    </div>
  );
}

export default App;