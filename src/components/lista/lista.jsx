import { useEffect, useState } from "react";
import { supabaseService } from "../../services/supabase.service";
import "./lista.css";

function ListaSolicitudes() {
	const [solicitudes, setSolicitudes] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [isOnline, setIsOnline] = useState(navigator.onLine);

	const cargarSolicitudes = async () => {
		try {
			setLoading(true);
			setError(null);
			const data = await supabaseService.obtenerSolicitudes();
			setSolicitudes(data);
		} catch (err) {
			console.error(err);
			setError("Error de conexión. Intenta recargar.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const handleOnline = () => {
			setIsOnline(true);
			setError(null);
			cargarSolicitudes();
		};

		const handleOffline = () => {
			setIsOnline(false);
			setError("Sin conexión a internet.");
		};

		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);

		if (navigator.onLine) {
			cargarSolicitudes();
		} else {
			setLoading(false);
			setError("Sin conexión a internet.");
		}

		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);

	return (
		<div className="lista">
			<h2>Solicitudes</h2>

			{loading && <p>Cargando solicitudes...</p>}

			{error && (
				<div className="error">
					<p>{error}</p>
					<button onClick={cargarSolicitudes}>Reintentar</button>
				</div>
			)}

			{!loading && !error && solicitudes.length === 0 && (
				<p>No hay solicitudes</p>
			)}

			{!loading && !error && solicitudes.length > 0 && (
				<div className="lista-contenedor">
					{solicitudes.map((s) => (
						<div key={s.id} className="card">
							<h3>{s.titulo}</h3>
							<p>{s.descripcion}</p>
							<p>
								<strong>Categoría:</strong> {s.categoria}
							</p>
							<p>
								<strong>Prioridad:</strong> {s.prioridad}
							</p>
							<p>
								<strong>Email:</strong> {s.email}
							</p>
						</div>
					))}
				</div>
			)}
		</div>
	);
}

export default ListaSolicitudes;
