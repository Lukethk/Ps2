const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  
  ENDPOINTS: {
    FORMULARIO: '/formulario',
    UPLOAD: '/upload',
    VALIDATE: '/validate'
  },
  
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  
  TIMEOUT: 30000,
  
  FILE_CONFIG: {
    MAX_SIZE: 10 * 1024 * 1024,
    ALLOWED_TYPES: {
      documents: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
      images: ['image/jpeg', 'image/png', 'image/gif']
    }
  }
};

export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: API_CONFIG.HEADERS,
    timeout: API_CONFIG.TIMEOUT,
    ...options
  };
  
  try {
    const response = await fetch(url, defaultOptions);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

export const enviarFormulario = async (formData) => {
  return apiRequest(API_CONFIG.ENDPOINTS.FORMULARIO, {
    method: 'POST',
    body: JSON.stringify(formData)
  });
};

export const subirArchivos = async (files, tipo) => {
  const formData = new FormData();
  
  Array.from(files).forEach((file, index) => {
    formData.append(`files[${index}]`, file);
  });
  
  formData.append('tipo', tipo);
  
  return apiRequest(API_CONFIG.ENDPOINTS.UPLOAD, {
    method: 'POST',
    headers: {},
    body: formData
  });
};

export const validarDatos = async (datos) => {
  return apiRequest(API_CONFIG.ENDPOINTS.VALIDATE, {
    method: 'POST',
    body: JSON.stringify(datos)
  });
};

export default API_CONFIG; 