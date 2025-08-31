# crud-react
# Migración a React con Vite: Landing Page de Registro de Usuarios

Este proyecto es la migración de una página web estática a una aplicación de React, con el objetivo de demostrar los conceptos de componentes, estado, y manejo de eventos, utilizando la velocidad y eficiencia de **Vite**.

## Requisitos Previos

* **Node.js**: Asegúrate de tener Node.js instalado en tu sistema. Puedes descargarlo desde [nodejs.org](https://nodejs.org/).

## Pasos para la Instalación y Ejecución

1.  **Crear un nuevo proyecto de React con Vite**:
    Abre tu terminal y ejecuta el siguiente comando. Esto iniciará el asistente de Vite para configurar tu proyecto. Sigue las instrucciones y elige:
    * **Project name**: `registro-app`
    * **Framework**: `React`
    * **Variant**: `TypeScript`

    ```bash
    npm create vite@latest
    ```

2.  **Navegar al directorio del proyecto e instalar dependencias**:
    Ingresa a la carpeta que se acaba de crear y luego instala las dependencias de React.

    ```bash
    cd registro-app
    npm install
    ```

3.  **Instalar dependencias de Bootstrap**:
    Para mantener el mismo estilo de la página original, instala Bootstrap y los iconos de Bootstrap.

    ```bash
    npm install bootstrap bootstrap-icons
    ```

4.  **Configurar Bootstrap en tu proyecto**:
    Abre el archivo `src/main.jsx` y agrega las importaciones de CSS de Bootstrap y sus iconos.

    ```javascript
    import React from 'react'
    import ReactDOM from 'react-dom/client'
    import App from './App.jsx'

    // Importaciones de Bootstrap
    import 'bootstrap/dist/css/bootstrap.min.css';
    import 'bootstrap-icons/font/bootstrap-icons.min.css';

    // Puedes importar tu archivo de estilos personalizados aquí si lo creas
    // import './index.css';

    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
    ```

5.  **Limpiar la estructura del proyecto**:
    En la carpeta `src`, borra los archivos `App.css`, `index.css` y `assets` para tener un lienzo en blanco.

6.  **Crear los componentes de React**:
    Dentro de la carpeta `src`, crea los siguientes archivos:
    * `App.jsx`: El componente principal de la aplicación. Reemplaza el contenido por el que te proporciono más abajo.
    * `RegistroForm.jsx`: Componente para el formulario de registro.
    * `UsuariosTabla.jsx`: Componente para la tabla de usuarios.

7.  **Desarrollar los componentes**:
    * **App.jsx**: Aquí es donde todo se une. Declara el **estado** principal para la lista de usuarios. Usa los **hooks** `useState` y `useEffect` para gestionar la persistencia de datos con `localStorage`. Importa y renderiza los componentes `RegistroForm` y `UsuariosTabla`.
    * **RegistroForm.jsx**: Copia el código del formulario, adaptando los atributos como `class` a `className` y los `label` para que funcionen con React. Implementa el **estado** para manejar los campos del formulario y el **manejo de eventos** para el `onSubmit`.
    * **UsuariosTabla.jsx**: Copia la estructura de la tabla, y usa el método `map()` de JavaScript para renderizar dinámicamente cada usuario en la tabla. Agrega los botones de edición y eliminación.

8.  **Ejecutar la aplicación**:
    Una vez que hayas completado los pasos anteriores, ejecuta el comando para iniciar el servidor de desarrollo.

    ```bash
    npm run dev
    ```

9.  **Visualizar el resultado**:
    Abre tu navegador y navega a la dirección que te indique la terminal (generalmente `http://localhost:5173/`). Verás tu aplicación de registro de usuarios, ahora con toda la potencia de React y la velocidad de Vite.

## Estructura del Proyecto