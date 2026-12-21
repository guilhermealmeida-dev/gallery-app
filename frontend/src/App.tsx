import { RouterProvider } from "react-router/dom";
import { router } from "./app/routes/router";
import { AuthProvider } from "./features/auth/context/AuthProvider";

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;