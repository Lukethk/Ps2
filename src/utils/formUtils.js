// Utilidades para el manejo del formulario

// Validaciones específicas para campos del formulario
export const validaciones = {
  // Validar email
  email: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },
  
  // Validar teléfono
  telefono: (telefono) => {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
    return phoneRegex.test(telefono);
  },
  
  // Validar que sea un número positivo
  numeroPositivo: (numero) => {
    return !isNaN(numero) && numero >= 0;
  },
  
  // Validar fecha
  fecha: (fecha) => {
    const fechaObj = new Date(fecha);
    return fechaObj instanceof Date && !isNaN(fechaObj);
  },
  
  // Validar que no esté vacío
  requerido: (valor) => {
    return valor !== null && valor !== undefined && valor.toString().trim() !== '';
  },
  
  // Validar longitud mínima
  longitudMinima: (valor, longitud) => {
    return valor && valor.toString().length >= longitud;
  },
  
  // Validar longitud máxima
  longitudMaxima: (valor, longitud) => {
    return valor && valor.toString().length <= longitud;
  }
};

// Función para limpiar datos antes del envío
export const limpiarDatos = (datos) => {
  const datosLimpios = {};
  
  Object.keys(datos).forEach(key => {
    const valor = datos[key];
    
    if (typeof valor === 'string') {
      datosLimpios[key] = valor.trim();
    } else if (Array.isArray(valor)) {
      datosLimpios[key] = valor.filter(item => item && item.trim() !== '');
    } else {
      datosLimpios[key] = valor;
    }
  });
  
  return datosLimpios;
};

// Función para formatear datos para el backend
export const formatearDatos = (datos) => {
  const datosFormateados = { ...datos };
  
  // Convertir arrays vacíos a null para el backend
  Object.keys(datosFormateados).forEach(key => {
    if (Array.isArray(datosFormateados[key]) && datosFormateados[key].length === 0) {
      datosFormateados[key] = null;
    }
  });
  
  // Agregar timestamp
  datosFormateados.timestamp = new Date().toISOString();
  
  return datosFormateados;
};

// Función para validar archivos
export const validarArchivo = (archivo, configuracion) => {
  const errores = [];
  
  // Validar tamaño
  if (archivo.size > configuracion.MAX_SIZE) {
    errores.push(`El archivo ${archivo.name} excede el tamaño máximo permitido`);
  }
  
  // Validar tipo
  const extension = archivo.name.toLowerCase().split('.').pop();
  const tipoMIME = archivo.type;
  
  const tiposPermitidos = configuracion.ALLOWED_TYPES.documents.concat(
    configuracion.ALLOWED_TYPES.images
  );
  
  const esTipoValido = tiposPermitidos.some(tipo => 
    tipo.startsWith('.') ? 
      `.${extension}` === tipo : 
      tipoMIME === tipo
  );
  
  if (!esTipoValido) {
    errores.push(`El archivo ${archivo.name} no es de un tipo permitido`);
  }
  
  return errores;
};

// Función para generar ID único
export const generarId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Función para formatear números
export const formatearNumero = (numero) => {
  return new Intl.NumberFormat('es-ES').format(numero);
};

// Función para formatear moneda
export const formatearMoneda = (cantidad, moneda = 'USD') => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: moneda
  }).format(cantidad);
};

// Función para formatear fecha
export const formatearFecha = (fecha) => {
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(fecha));
};

// Función para crear copia de seguridad local
export const crearBackup = (datos) => {
  try {
    const backup = {
      datos,
      timestamp: new Date().toISOString(),
      id: generarId()
    };
    
    localStorage.setItem('formulario_backup', JSON.stringify(backup));
    return true;
  } catch (error) {
    console.error('Error al crear backup:', error);
    return false;
  }
};

// Función para restaurar backup
export const restaurarBackup = () => {
  try {
    const backup = localStorage.getItem('formulario_backup');
    if (backup) {
      return JSON.parse(backup);
    }
    return null;
  } catch (error) {
    console.error('Error al restaurar backup:', error);
    return null;
  }
};

// Función para limpiar backup
export const limpiarBackup = () => {
  try {
    localStorage.removeItem('formulario_backup');
    return true;
  } catch (error) {
    console.error('Error al limpiar backup:', error);
    return false;
  }
};

// Función para exportar datos como JSON
export const exportarDatos = (datos, nombreArchivo = 'formulario_bomberos') => {
  try {
    const datosExportar = {
      ...datos,
      exportado: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(datosExportar, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${nombreArchivo}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error al exportar datos:', error);
    return false;
  }
}; 