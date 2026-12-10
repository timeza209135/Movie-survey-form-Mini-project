import Header from "./components/Header";
import SurveyForm from "./components/SurveyForm";

function App() {
  return (
    <main className="flex min-h-screen items-start justify-center bg-[#f3f4f6] px-4 py-10">
      <section className="w-full max-w-md overflow-hidden rounded-b-2xl bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)]">
        <Header />
        <SurveyForm />
      </section>
    </main>
  );
}

export default App;
