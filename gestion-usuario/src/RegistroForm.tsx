import { useState, useEffect } from 'react';
import type { Usuario, RegistroFormProps } from './types.ts';

const RegistroForm = ({ onSave, editData }: RegistroFormProps) => {
    const [formData, setFormData] = useState<Usuario>({
        nombre: '',
        apellidos: '',
        dni: '',
        sexo: '0',
        direccion: ''
    });

    // Si hay datos para editar, actualizamos el estado del formulario
    useEffect(() => {
        if (editData) {
            setFormData(editData);
        } else {
            setFormData({
                nombre: '',
                apellidos: '',
                dni: '',
                sexo: '0',
                direccion: ''
            });
        }
    }, [editData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validar que el sexo no sea el valor predeterminado '0'
        if (formData.sexo === '0') {
            alert('Por favor, seleccione una opción para el sexo.');
            return; // Evita que la función continúe
        }

        onSave(formData);
    };

    return (
        <form className="mb-4 p-3 bg-white rounded shadow-sm" style={{ minWidth: '350px', maxWidth: '600px', width: '100%' }} onSubmit={handleSubmit}>
            <div className="row g-2">
                <div className="col-md-6">
                    <label className="form-label">
                        Nombre:
                        <input type="text" name="nombre" className="form-control" value={formData.nombre} onChange={handleChange} required />
                    </label>
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Apellidos:
                        <input type="text" name="apellidos" className="form-control" value={formData.apellidos} onChange={handleChange} required />
                    </label>
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        DNI:
                        <input type="text" name="dni" className="form-control" value={formData.dni} onChange={handleChange} required />
                    </label>
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Sexo:
                        <select name="sexo" className="form-select" value={formData.sexo} onChange={handleChange}>
                            <option value="0">- Seleccione -</option>
                            <option value="1">Hombre</option>
                            <option value="2">Mujer</option>
                        </select>
                    </label>
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Dirección:
                        <textarea name="direccion" className="form-control" rows={2} value={formData.direccion} onChange={handleChange} required></textarea>
                    </label>
                </div>
                <div className="col-12">
                    <button type="submit" className="btn btn-primary">
                        {editData ? 'Actualizar' : 'Salvar'}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default RegistroForm;