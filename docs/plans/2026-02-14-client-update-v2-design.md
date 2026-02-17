# Design Doc: Actualización de Flujo de Cliente (Formulario v2)

**Fecha:** 2026-02-14  
**Estado:** Aprobado  
**Referencia:** openapi.yaml (v2.0.0)

## 1. Objetivos
- Actualizar el formulario de cliente para cumplir con la especificación OpenAPI v2.
- Cambiar el manejo de campos booleanos (`true`/`false`) a strings (`"Sí"`/`"No"`) para compatibilidad con el backend.
- Reestructurar el Wizard en 3 pasos específicos, moviendo datos de contacto al Paso 1.
- Implementar selector de Provincia y Municipio de España con la lista completa (>8,000 entradas) y carga optimizada.
- Aplicar reglas de negocio: Validación de +18 años y advertencia por fecha de entrada > 2025.

## 2. Arquitectura de Datos

### 2.1. Tipos de TypeScript (`src/types/client.ts`)
Se añadirán los nuevos campos al tipo `Client`:
- `countryOfBirth`: string
- `province`: string
- `municipality`: string
- `entryWay`: 'Aérea' | 'Terrestre' | 'Marítima'
- `stayDuration`: string
- `isRegisteredInTownHall`: 'Sí' | 'No'
- `townHallRegistrationDate`: string (ISO date)
- `hasCriminalRecord`: 'Sí' | 'No'
- `criminalRecordCountry`: string (opcional)
- `criminalRecordDate`: string (opcional)

### 2.2. Validación con Zod (`src/services/clientService.ts`)
El `clientUpdateSchema` se actualizará para incluir:
- **Edad**: `fechaNacimiento` validada para asegurar que el cliente tenga >= 18 años.
- **Lógica Condicional**: 
  - Si `isRegisteredInTownHall === 'Sí'`, `townHallRegistrationDate` es requerido.
  - Si `hasCriminalRecord === 'Sí'`, `criminalRecordCountry` y `criminalRecordDate` son requeridos.
- **Transformación**: Asegurar que los datos enviados al API coincidan exactamente con los enums de OpenAPI.

## 3. Localizaciones (España)
Para manejar los ~8,131 municipios sin impactar el rendimiento:
- **`src/utils/spain-locations.ts`**: Contendrá un objeto `SPAIN_DATA` con:
    - `provinces`: Array de nombres de provincias.
    - `municipalities`: Un mapa donde la clave es el nombre de la provincia y el valor es un array de sus municipios.
- **Componente `LocationSelector`**: Utilizará `Combobox` (de una librería como Headless UI o implementación propia) para permitir búsqueda por texto y filtrado eficiente.

## 4. Estructura del Wizard

### Paso 1: Datos Personales y Contacto
- **Campos**: Nombre, Apellidos, Fecha Nacimiento, Nacionalidad, País de Nacimiento, Sexo, Estado Civil, Email, Teléfono (con prefijo), Dirección, Provincia, Municipio.
- **Acción**: Validar edad antes de permitir el "Siguiente".

### Paso 2: Situación en España
- **Campos**: Fecha de entrada, Vía de entrada, Duración de estancia, Empadronamiento (Sí/No), Fecha de empadronamiento.
- **Lógica**: Si `entryDate` > 31/12/2025, mostrar un banner informativo indicando que el caso será "Rechazado (Regla Legal)".

### Paso 3: Antecedentes
- **Campos**: Antecedentes (Sí/No), País, Fecha aproximada.
- **Acción**: Al finalizar, enviar el objeto completo al endpoint `PUT /clients/{id}`.

## 5. Estrategia de Implementación
1.  Actualizar tipos e interfaces globales.
2.  Crear base de datos de localizaciones de España.
3.  Actualizar esquema de validación Zod en el servicio.
4.  Refactorizar `StepPersonalData` (ahora incluye contacto y dirección).
5.  Refactorizar `StepSituation` (añadir lógica de strings y fecha empadronamiento).
6.  Refactorizar `StepBackground` (añadir campos condicionales y lógica de strings).
7.  Ajustar `WizardLayout` para manejar la nueva distribución de datos.
