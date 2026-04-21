import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabaseService } from "../../services/supabase.service";
import "./form.css";

const initialState = {
	titulo: "",
	descripcion: "",
	categoria: "soporte",
	prioridad: 1,
	email: "",
};

function Form() {
	const navigate = useNavigate();
	const [formData, setFormData] = useState(initialState);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const submittingRef = useRef(false);

	const handleChange = ({ target: { name, value } }) =>
		setFormData((prev) => ({ ...prev, [name]: value }));

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (submittingRef.current) return;
		if (!navigator.onLine) {
			alert("No se puede enviar la solicitud sin conexión a internet.");
			return;
		}

		submittingRef.current = true;
		setIsSubmitting(true);

		try {
			await supabaseService.crearSolicitud(formData);
			alert("Solicitud enviada");
			setFormData(initialState);
		} catch (error) {
			console.error(error);
			alert("Error de conexión. Revisa tu internet e inténtalo de nuevo.");
		} finally {
			submittingRef.current = false;
			setIsSubmitting(false);
		}
	};

	return (
		<div className="form">
			<form onSubmit={handleSubmit}>
				<h1>Crear solicitud</h1>

				<label>Título</label>
				<input
					type="text"
					name="titulo"
					value={formData.titulo}
					onChange={handleChange}
					minLength="5"
					maxLength="60"
					required
				/>

				<label>Descripción</label>
				<textarea
					name="descripcion"
					value={formData.descripcion}
					onChange={handleChange}
					minLength="20"
					maxLength="500"
					required
				/>

				<label>Categoría</label>
				<select
					name="categoria"
					value={formData.categoria}
					onChange={handleChange}
				>
					<option value="soporte">Soporte</option>
					<option value="facturacion">Facturación</option>
					<option value="otro">Otro</option>
				</select>

				<label>Prioridad</label>
				<input
					type="number"
					name="prioridad"
					value={formData.prioridad}
					onChange={handleChange}
					min="1"
					max="5"
					required
				/>

				<label>Email</label>
				<input
					type="email"
					name="email"
					value={formData.email}
					onChange={handleChange}
					required
				/>

				<button type="submit" disabled={isSubmitting}>
					{isSubmitting ? "Enviando..." : "Enviar solicitud"}
				</button>
				<button type="button" onClick={() => navigate("/solicitudes")}>
					Ver solicitudes
				</button>
			</form>
		</div>
	);
}

export default Form;
