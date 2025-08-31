import { useState, useEffect } from 'react';
import RegistroForm from './RegistroForm.tsx';
import UsuariosTabla from './UsuariosTabla.tsx';
import type { Usuario } from './types.ts';
import './App.css';

function App() {
  // Inicializamos el estado 'usuarios' directamente desde localStorage
  const [usuarios, setUsuarios] = useState<Usuario[]>(() => {
    // Intentamos obtener los datos del localStorage
    const storedUsers = localStorage.getItem('usuarios');
    // Si hay datos, los parseamos y los retornamos. Si no, retornamos un array vacío.
    return storedUsers ? JSON.parse(storedUsers) : [];
  });
  
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState<Usuario | null>(null);

  // Este useEffect solo se encarga de GUARDAR los datos cuando 'usuarios' cambia
  useEffect(() => {
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
  }, [usuarios]);

  const handleSave = (usuario: Usuario) => {
    const newUsuarios = [...usuarios];
    if (editIndex !== null) {
      newUsuarios[editIndex] = usuario;
      setEditIndex(null);
    } else {
      newUsuarios.push(usuario);
    }
    setUsuarios(newUsuarios);
    setFormData(null);
  };

  const handleEdit = (index: number) => {
    setEditIndex(index);
    setFormData(usuarios[index]);
  };

  const handleDelete = (index: number) => {
    const newUsuarios = usuarios.filter((_, i) => i !== index);
    setUsuarios(newUsuarios);
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">Registro de Usuarios</h1>
      <div className="d-flex justify-content-center">
        <RegistroForm onSave={handleSave} editData={formData} />
      </div>
      <div className="table-responsive mt-5">
        <UsuariosTabla usuarios={usuarios} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;