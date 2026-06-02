// Reemplaza esto con tus credenciales reales de Supabase (las encuentras en Settings > API)
const SUPABASE_URL = 'https://jcfryeznyeyceojicgey.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjZnJ5ZXpueWV5Y2VvamljZ2V5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0MjI0MDksImV4cCI6MjA5NTk5ODQwOX0.eQ9sZoCSCysQ_N_LXg2PiJzSX2CeagPOQsV7MQ-QZ2Y';

export async function getReports() {
  const endpoint = `${SUPABASE_URL}/rest/v1/reports`; // Apunta directo al recurso REST de la tabla

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    // Control de errores analizando el estado response.ok
    if (!response.ok) {
      throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
    
  } catch (error) {
    console.error("Error detectado en reportEngine:", error.message);
    throw error;
  }
}