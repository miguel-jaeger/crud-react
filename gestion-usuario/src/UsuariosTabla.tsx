import type { UsuariosTablaProps } from './types.ts';

const UsuariosTabla = ({ usuarios, onEdit, onDelete }: UsuariosTablaProps) => {
    const getSexoLabel = (sexoValue: string) => {
        switch (sexoValue) {
            case '1':
                return 'Hombre';
            case '2':
                return 'Mujer';
            default:
                return '-'; // Maneja el caso del valor por defecto '0' o cualquier otro
        }
    };
    return (
        <table className="table table-bordered table-striped table-hover align-middle">
            <thead className="table-light">
                <tr>
                    <th>Nª</th>
                    <th>Nombre</th>
                    <th>Apellidos</th>
                    <th>Sexo</th>
                    <th>DNI</th>
                    <th>Dirección</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {usuarios.length > 0 ? (
                    usuarios.map((usuario, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{usuario.nombre}</td>
                            <td>{usuario.apellidos}</td>
                            <td>{getSexoLabel(usuario.sexo)}</td>
                            <td>{usuario.dni}</td>
                            <td>{usuario.direccion}</td>
                            <td>
                                <button className="icon-btn" onClick={() => onEdit(index)} title="Editar usuario">
                                    <i className="bi bi-pencil-square"></i>
                                </button>
                                <button className="icon-btn" onClick={() => onDelete(index)} title="Eliminar usuario">
                                    <i className="bi bi-trash"></i>
                                </button>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={6} className="text-center">No hay usuarios registrados.</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

export default UsuariosTabla;