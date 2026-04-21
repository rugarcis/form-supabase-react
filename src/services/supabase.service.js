import { supabase } from "./supabase.js";

class SupabaseService {
	async crearSolicitud(datos) {
		const { data, error } = await supabase.from("solicitudes").insert([datos]);

		if (error) {
			throw error;
		}

		return data;
	}

	async obtenerSolicitudes() {
		const { data, error } = await supabase
			.from("solicitudes")
			.select("*")
			.order("created_at", { ascending: false });

		if (error) {
			throw error;
		}

		return data;
	}
}

export const supabaseService = new SupabaseService();
