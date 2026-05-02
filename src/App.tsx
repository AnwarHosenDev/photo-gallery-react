import { ThemeToggle } from "./components/ThemeToggle";

const App = () => {
  return (
    <div className="p-20">
      <div className="absolute bottom-4 right-4">
        <ThemeToggle />
      </div>
      <h1 className="text-4xl">Photo Gallery</h1>
    </div>
  );
};

export default App;
