import { useEffect, useState } from "react";

// DEFINIMOS LA INTERFAZ PARA LOS DATOS DE LA HABITACIÓN
export interface Room {
  _id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  amenities: string[];
}

function Catalogo() {
    // ESTADOS PARA MANEJAR LOS DATOS, EL CARGANDO Y LOS ERRORES
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCervezas = async () => {
            try {
                const response = await fetch("https://gh-budapest-rooms.vercel.app/api/rooms");
                if (!response.ok) {
                    throw new Error(`Error HTTP: ${response.status}`);
                }
                const data = await response.json();
                setRooms(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error desconocido');
            } finally {
                setLoading(false);
            }       
        };
        fetchCervezas();
    }, []); // EL ARRAY VACÍO HACE QUE SE EJECUTE SOLO UNA VEZ AL MONTAR EL COMPONENTE
  return (
    <div className="min-h-screen bg-amber-50 p-8 font-sans">
        <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl font-black text-amber-900 text-center mb-10 tracking-tight">Grand Budapest Hotel - Rooms</h1>

            { loading && (
                <div className="text-center text-amber-600 font-bold text-xl animate-pulse">
            Loading rooms... ⏳
          </div>
            )}

            {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-sm text-center">
            ⚠️ {error}
          </div>
            )}

            {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room._id} className="bg-white p-6 rounded-2xl shadow-md border border-amber-100 hover:shadow-xl transition-shadow relative overflow-hidden">
                
                {/* Precio en la esquina */}
                <div className="absolute top-0 right-0 bg-amber-500 text-white font-black px-4 py-1 rounded-bl-lg text-sm">
                  ${room.price}/night
                </div>

                <h2 className="text-2xl font-bold text-slate-800 mb-1">{room.name}</h2>
                <p className="text-amber-600 font-semibold uppercase text-sm mb-4 tracking-wider">
                  {room.category}
                </p>
                
                <p className="text-slate-600 text-sm mb-4">{room.description}</p>

                <div className="mt-4">
                  <p className="text-slate-700 font-semibold text-sm mb-2">Amenities:</p>
                  <ul className="flex flex-col gap-1">
                    {room.amenities.map((amenity, index) => (
                      <li key={index} className="flex items-center gap-2 text-slate-500 text-sm">
                        <span>✨</span>
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
              </div>

            ))}
          </div>
        )}

        </div>
    </div>
  )
}

export default Catalogo