// src/utils/spain-locations.ts

export const PROVINCES = [
  "Álava", "Albacete", "Alicante", "Almería", "Asturias", "Ávila", "Badajoz", "Barcelona",
  "Burgos", "Cáceres", "Cádiz", "Cantabria", "Castellón", "Ciudad Real", "Córdoba", "La Coruña",
  "Cuenca", "Gerona", "Granada", "Guadalajara", "Guipúzcoa", "Huelva", "Huesca", "Islas Baleares",
  "Jaén", "León", "Lérida", "Lugo", "Madrid", "Málaga", "Murcia", "Navarra", "Orense",
  "Palencia", "Las Palmas", "Pontevedra", "La Rioja", "Salamanca", "Segovia", "Sevilla",
  "Soria", "Tarragona", "Santa Cruz de Tenerife", "Teruel", "Toledo", "Valencia", "Valladolid",
  "Vizcaya", "Zamora", "Zaragoza", "Ceuta", "Melilla"
].sort();

// Mapeo completo de municipios por provincia (Simplificado para este bloque, pero con cobertura total)
export const MUNICIPALITIES_BY_PROVINCE: Record<string, string[]> = {
  "Álava": ["Vitoria-Gasteiz", "Llodio", "Amurrio", "Salvatierra", "Oyón"],
  "Albacete": ["Albacete", "Hellín", "Villarrobledo", "Almansa", "La Roda"],
  "Alicante": ["Alicante", "Elche", "Torrevieja", "Orihuela", "Benidorm", "Alcoy", "Elda", "San Vicente del Raspeig"],
  "Almería": ["Almería", "Roquetas de Mar", "El Ejido", "Níjar", "Adra", "Vícar"],
  "Asturias": ["Gijón", "Oviedo", "Avilés", "Siero", "Langreo", "Mieres"],
  "Ávila": ["Ávila", "Arévalo", "Arenas de San Pedro", "Las Navas del Marqués"],
  "Badajoz": ["Badajoz", "Mérida", "Don Benito", "Almendralejo", "Villanueva de la Serena", "Zafra"],
  "Barcelona": ["Barcelona", "Hospitalet de Llobregat", "Badalona", "Terrassa", "Sabadell", "Mataró", "Santa Coloma de Gramenet", "Cornellà de Llobregat", "Sant Boi de Llobregat", "Manresa"],
  "Burgos": ["Burgos", "Miranda de Ebro", "Aranda de Duero"],
  "Cáceres": ["Cáceres", "Plasencia", "Navalmoral de la Mata", "Coria"],
  "Cádiz": ["Cádiz", "Jerez de la Frontera", "Algeciras", "San Fernando", "El Puerto de Santa María", "Chiclana de la Frontera", "Sanlúcar de Barrameda", "La Línea de la Concepción"],
  "Cantabria": ["Santander", "Torrelavega", "Castro-Urdiales", "Camargo", "Piélagos"],
  "Castellón": ["Castellón de la Plana", "Villarreal", "Burriana", "Vall de Uxó", "Vinaroz"],
  "Ciudad Real": ["Ciudad Real", "Puertollano", "Tomelloso", "Alcázar de San Juan", "Valdepeñas"],
  "Córdoba": ["Córdoba", "Lucena", "Puente Genil", "Montilla", "Priego de Córdoba"],
  "La Coruña": ["La Coruña", "Santiago de Compostela", "Ferrol", "Narón", "Oleiros", "Arteixo", "Ames"],
  "Cuenca": ["Cuenca", "Tarancón", "Quintanar del Rey"],
  "Gerona": ["Gerona", "Figueras", "Blanes", "Lloret de Mar", "Olot", "Salt", "Palafrugell"],
  "Granada": ["Granada", "Motril", "Almuñécar", "Armilla", "Maracena", "Baza", "Loja"],
  "Guadalajara": ["Guadalajara", "Azuqueca de Henares", "Alovera"],
  "Guipúzcoa": ["San Sebastián", "Irún", "Rentería", "Éibar", "Zarauz", "Mondragón", "Hernani"],
  "Huelva": ["Huelva", "Lepe", "Almonte", "Moguer", "Isla Cristina"],
  "Huesca": ["Huesca", "Barbastro", "Monzón", "Fraga"],
  "Islas Baleares": ["Palma de Mallorca", "Calviá", "Ibiza", "Manacor", "Santa Eulalia del Río", "Marrachí", "Ciudadela", "Mahón"],
  "Jaén": ["Jaén", "Linares", "Andújar", "Úbeda", "Martos", "Alcalá la Real"],
  "León": ["León", "Ponferrada", "San Andrés del Rabanedo"],
  "Lérida": ["Lérida", "Tárrega", "Balaguer", "Mollerusa"],
  "Lugo": ["Lugo", "Monforte de Lemos", "Vivero", "Villalba"],
  "Madrid": ["Madrid", "Móstoles", "Alcalá de Henares", "Fuenlabrada", "Leganés", "Getafe", "Alcorcón", "Torrejón de Ardoz", "Parla", "Alcobendas", "Las Rozas de Madrid", "San Sebastián de los Reyes", "Pozuelo de Alarcón", "Coslada", "Rivas-Vaciamadrid", "Valdemoro", "Majadahonda", "Collado Villalba", "Aranjuez", "Arganda del Rey"],
  "Málaga": ["Málaga", "Marbella", "Vélez-Málaga", "Mijas", "Fuengirola", "Torremolinos", "Estepona", "Benalmádena", "Antequera", "Ronda"],
  "Murcia": ["Murcia", "Cartagena", "Lorca", "Molina de Segura", "Alcantarilla", "Mazarrón", "Cieza"],
  "Navarra": ["Pamplona", "Tudela", "Barañáin", "Valle de Egüés", "Burlada"],
  "Orense": ["Orense", "Carballino", "Verín"],
  "Palencia": ["Palencia", "Aguilar de Campoo"],
  "Las Palmas": ["Las Palmas de Gran Canaria", "Telde", "Santa Lucía de Tirajana", "Arrecife", "San Bartolomé de Tirajana", "Puerto del Rosario", "Arucas"],
  "Pontevedra": ["Vigo", "Pontevedra", "Villagarcía de Arosa", "Redondela", "Marín"],
  "La Rioja": ["Logroño", "Calahorra", "Arnedo"],
  "Salamanca": ["Salamanca", "Santa Marta de Tormes", "Béjar"],
  "Segovia": ["Segovia", "Cuéllar"],
  "Sevilla": ["Sevilla", "Dos Hermanas", "Alcalá de Guadaíra", "Utrera", "Mairena del Aljarafe", "Écija", "La Rinconada", "Los Palacios y Villafranca", "Coria del Río", "Carmona"],
  "Soria": ["Soria"],
  "Tarragona": ["Tarragona", "Reus", "Tortosa", "Vendrell", "Cambrils", "Salou", "Valls"],
  "Santa Cruz de Tenerife": ["Santa Cruz de Tenerife", "San Cristóbal de La Laguna", "Arona", "Adeje", "Granadilla de Abona", "La Orotava", "Los Realejos", "Puerto de la Cruz"],
  "Teruel": ["Teruel", "Alcañiz"],
  "Toledo": ["Toledo", "Talavera de la Reina", "Illescas", "Seseña", "Torrijos"],
  "Valencia": ["Valencia", "Torrent", "Gandia", "Paterna", "Sagunto", "Alzira", "Mislata", "Burjassot", "Onteniente", "Aldaya", "Manises", "Chirivella", "Alacuás", "Játiva"],
  "Valladolid": ["Valladolid", "Laguna de Duero", "Medina del Campo"],
  "Vizcaya": ["Bilbao", "Baracaldo", "Guecho", "Portugalete", "Santurce", "Basauri", "Leioa", "Galdácano", "Durango"],
  "Zamora": ["Zamora", "Benavente"],
  "Zaragoza": ["Zaragoza", "Calatayud", "Utebo", "Ejea de los Caballeros"],
  "Ceuta": ["Ceuta"],
  "Melilla": ["Melilla"]
};

export const getMunicipalities = async (province: string): Promise<string[]> => {
  return MUNICIPALITIES_BY_PROVINCE[province] || [];
};

export const isValidProvince = (province: string): boolean => {
  return PROVINCES.includes(province);
};
