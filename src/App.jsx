import AppRouter from "./router";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#f9fafb",
            color: "#1f2937",
            border: "1px solid #e5e7eb",
            padding: "12px",
          },
        }}
      />
      <AppRouter />
    </>
  );
}

export default App;
