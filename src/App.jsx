import "./App.css";
import HeadForm from "./Components/HeadForm";
import FooterForm from "./Components/FooterForm";
import Forms from "./Components/Forms";

function App() {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <header>
          <HeadForm></HeadForm>
        </header>
        <main className="flex-1">
          <Forms></Forms>
        </main>
        <footer>
          <FooterForm></FooterForm>
        </footer>
      </div>
    </>
  );
}

export default App;
