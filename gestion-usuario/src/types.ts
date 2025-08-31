export interface Usuario {
    nombre: string;
    apellidos: string;
    dni: string;
    sexo: string;
    direccion: string;
}

export interface RegistroFormProps {
    onSave: (usuario: Usuario) => void;
    editData: Usuario | null;
}

export interface UsuariosTablaProps {
    usuarios: Usuario[];
    onEdit: (index: number) => void;
    onDelete: (index: number) => void;
}