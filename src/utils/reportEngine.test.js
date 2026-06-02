import { getReports } from './reportEngine.js';
import { jest } from '@jest/globals'; // <-- AGREGA ESTA LÍNEA MÁGICA AQUÍ

// Tiempo de espera amplio de 20 segundos requerido para pruebas de red reales
jest.setTimeout(20000);

describe('Pruebas E2E Live Network - CityFix', () => {
  
  test('Debe certificar la conexión exitosa y la estructura de datos real de Supabase', async () => {
    
    const reports = await getReports();

    // 1. Que devuelva un resultado que sea un array auténtico de JavaScript
    expect(Array.isArray(reports)).toBe(true);

    // 2. Que la longitud del array sea mayor a cero (lee los datos inyectados en la interfaz)
    expect(reports.length).toBeGreaterThan(0);

    // 3. Que el primer registro tenga las propiedades estructuradas correctamente
    const firstReport = reports[0];
    expect(firstReport).toHaveProperty('id');
    expect(firstReport).toHaveProperty('title');
    expect(firstReport).toHaveProperty('category');
    expect(firstReport).toHaveProperty('votes');

    // Validación adicional para asegurar tipos de datos correctos
    expect(typeof firstReport.title).toBe('string');
    expect(typeof firstReport.votes).toBe('number');
  });
  
});