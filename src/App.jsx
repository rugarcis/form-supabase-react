import { BrowserRouter, Routes, Route } from "react-router-dom";
import Form from "./components/form/form";
import ListaSolicitudes from "./components/lista/lista";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Form />} />
				<Route path="/solicitudes" element={<ListaSolicitudes />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
