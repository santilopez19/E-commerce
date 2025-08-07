import React, { useState } from 'react';
import { FaUpload, FaDownload, FaFileExcel } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminImport = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [importResult, setImportResult] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
      setFile(selectedFile);
    } else {
      toast.error('Por favor selecciona un archivo Excel (.xlsx)');
      e.target.value = null;
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!file) {
      toast.error('Por favor selecciona un archivo');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('/api/admin/import-excel', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setImportResult(response.data);
      toast.success('Archivo importado exitosamente');
      setFile(null);
      document.getElementById('file-input').value = '';
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error('Error importando archivo');
    } finally {
      setUploading(false);
    }
  };

  const downloadTemplate = () => {
    // Crear un archivo Excel de ejemplo
    const templateData = [
      { name: 'Laptop Gaming', description: 'Laptop para gaming de alto rendimiento', price: 1299.99, stock: 10, category: 'Electrónicos', image_url: 'https://via.placeholder.com/300x200' },
      { name: 'Smartphone Pro', description: 'Smartphone de última generación', price: 899.99, stock: 15, category: 'Electrónicos', image_url: 'https://via.placeholder.com/300x200' },
      { name: 'Auriculares Wireless', description: 'Auriculares bluetooth premium', price: 199.99, stock: 25, category: 'Accesorios', image_url: 'https://via.placeholder.com/300x200' },
    ];

    // Crear CSV content
    const headers = ['name', 'description', 'price', 'stock', 'category', 'image_url'];
    const csvContent = [
      headers.join(','),
      ...templateData.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');

    // Crear y descargar archivo
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'productos_template.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '30px' }}>Importar Productos</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* Upload Section */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Subir Archivo Excel</h3>
          
          <form onSubmit={handleUpload}>
            <div className="form-group">
              <label htmlFor="file-input">
                <FaFileExcel style={{ marginRight: '8px' }} />
                Seleccionar archivo Excel (.xlsx)
              </label>
              <input
                type="file"
                id="file-input"
                accept=".xlsx,.xls"
                onChange={handleFileChange}
                required
              />
              {file && (
                <p style={{ marginTop: '10px', color: '#28a745', fontSize: '0.9rem' }}>
                  ✓ Archivo seleccionado: {file.name}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={!file || uploading}
              className="btn btn-primary"
              style={{ 
                width: '100%', 
                padding: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              {uploading ? (
                'Importando...'
              ) : (
                <>
                  <FaUpload />
                  Importar Productos
                </>
              )}
            </button>
          </form>
        </div>

        {/* Template Download */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Descargar Plantilla</h3>
          
          <p style={{ marginBottom: '20px', color: '#666' }}>
            Descarga la plantilla de ejemplo para ver el formato correcto de los datos.
          </p>

          <button
            onClick={downloadTemplate}
            className="btn btn-secondary"
            style={{ 
              width: '100%', 
              padding: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            <FaDownload />
            Descargar Plantilla
          </button>

          <div style={{ 
            background: '#f8f9fa', 
            padding: '15px', 
            borderRadius: '4px', 
            marginTop: '20px',
            fontSize: '0.9rem'
          }}>
            <h4 style={{ marginBottom: '10px' }}>Formato Requerido:</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '5px' }}>• <strong>name:</strong> Nombre del producto</li>
              <li style={{ marginBottom: '5px' }}>• <strong>description:</strong> Descripción del producto</li>
              <li style={{ marginBottom: '5px' }}>• <strong>price:</strong> Precio (número)</li>
              <li style={{ marginBottom: '5px' }}>• <strong>stock:</strong> Cantidad en stock (número)</li>
              <li style={{ marginBottom: '5px' }}>• <strong>category:</strong> Categoría del producto</li>
              <li style={{ marginBottom: '5px' }}>• <strong>image_url:</strong> URL de la imagen</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Import Results */}
      {importResult && (
        <div className="card" style={{ marginTop: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>Resultado de la Importación</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>
                {importResult.successCount}
              </div>
              <div style={{ color: '#666' }}>Productos Importados</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc3545' }}>
                {importResult.errorCount}
              </div>
              <div style={{ color: '#666' }}>Errores</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff' }}>
                {importResult.total}
              </div>
              <div style={{ color: '#666' }}>Total Procesados</div>
            </div>
          </div>

          <div style={{ 
            background: '#d4edda', 
            border: '1px solid #c3e6cb', 
            padding: '15px', 
            borderRadius: '4px',
            marginTop: '20px'
          }}>
            <p style={{ margin: 0, color: '#155724' }}>
              {importResult.message}
            </p>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Instrucciones</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <h4 style={{ marginBottom: '10px', color: '#007bff' }}>1. Preparar el Archivo</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '5px' }}>• Usa el formato Excel (.xlsx)</li>
              <li style={{ marginBottom: '5px' }}>• Incluye las columnas requeridas</li>
              <li style={{ marginBottom: '5px' }}>• Verifica que los datos sean correctos</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '10px', color: '#28a745' }}>2. Subir Archivo</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '5px' }}>• Selecciona el archivo Excel</li>
              <li style={{ marginBottom: '5px' }}>• Haz clic en "Importar Productos"</li>
              <li style={{ marginBottom: '5px' }}>• Espera a que se complete el proceso</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '10px', color: '#ffc107' }}>3. Verificar Resultados</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '5px' }}>• Revisa el resumen de importación</li>
              <li style={{ marginBottom: '5px' }}>• Verifica los productos en la tienda</li>
              <li style={{ marginBottom: '5px' }}>• Corrige errores si es necesario</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminImport;
