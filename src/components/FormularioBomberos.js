import React, { useState } from 'react';
import { 
  DocumentTextIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PaperAirplaneIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const FormularioBomberos = () => {
  const [formData, setFormData] = useState({
    nombreEstacion: '',
    ubicacion: '',
    telefono: '',
    email: '',
    fechaReporte: '',
    totalPersonal: '',
    oficiales: '',
    bomberos: '',
    voluntarios: '',
    personalAdministrativo: '',
    vehiculosOperativos: '',
    vehiculosMantenimiento: '',
    equiposRescate: '',
    equiposComunicacion: '',
    equiposProteccion: '',
    estadoEdificio: '',
    necesidadesReparacion: '',
    espacioAlmacenamiento: '',
    instalacionesEntrenamiento: '',
    equiposEspecializados: [],
    vehiculosNecesarios: [],
    capacitacionesRequeridas: [],
    mejorasInfraestructura: [],
    observacionesGenerales: '',
    prioridades: '',
    presupuestoEstimado: '',
    documentos: null,
    fotos: null
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleCheckboxChange = (field, value, checked) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...(prev[field] || []), value]
        : (prev[field] || []).filter(item => item !== value)
    }));
  };

  const handleFileChange = (field, files) => {
    setFormData(prev => ({
      ...prev,
      [field]: files
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nombreEstacion) newErrors.nombreEstacion = 'El nombre de la estación es requerido';
    if (!formData.ubicacion) newErrors.ubicacion = 'La ubicación es requerida';
    if (!formData.telefono) newErrors.telefono = 'El teléfono es requerido';
    if (!formData.email) newErrors.email = 'El email es requerido';
    if (!formData.fechaReporte) newErrors.fechaReporte = 'La fecha del reporte es requerida';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Formato de email inválido';
    }
    
    const phoneRegex = /^[+]?[0-9\s\-()]{8,}$/;
    if (formData.telefono && !phoneRegex.test(formData.telefono)) {
      newErrors.telefono = 'Formato de teléfono inválido';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log('Datos del formulario:', formData);
        setIsSubmitted(true);
      } catch (error) {
        console.error('Error al enviar formulario:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleReset = () => {
    setFormData({
      nombreEstacion: '',
      ubicacion: '',
      telefono: '',
      email: '',
      fechaReporte: '',
      totalPersonal: '',
      oficiales: '',
      bomberos: '',
      voluntarios: '',
      personalAdministrativo: '',
      vehiculosOperativos: '',
      vehiculosMantenimiento: '',
      equiposRescate: '',
      equiposComunicacion: '',
      equiposProteccion: '',
      estadoEdificio: '',
      necesidadesReparacion: '',
      espacioAlmacenamiento: '',
      instalacionesEntrenamiento: '',
      equiposEspecializados: [],
      vehiculosNecesarios: [],
      capacitacionesRequeridas: [],
      mejorasInfraestructura: [],
      observacionesGenerales: '',
      prioridades: '',
      presupuestoEstimado: '',
      documentos: null,
      fotos: null
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const FormField = ({ label, type, value, onChange, required, error, options, placeholder, ...props }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      {type === 'select' ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`input-field ${error ? 'border-red-500' : ''}`}
          {...props}
        >
          {options.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`input-field min-h-[100px] resize-vertical ${error ? 'border-red-500' : ''}`}
          {...props}
        />
      ) : type === 'file' ? (
        <div className="relative">
          <input
            type="file"
            onChange={(e) => onChange(e.target.files)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            {...props}
          />
          <div className="border-2 border-dashed border-primary-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors">
            <DocumentTextIcon className="w-8 h-8 text-primary-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">
              Haga clic para seleccionar archivos o arrastre aquí
            </p>
          </div>
        </div>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`input-field ${error ? 'border-red-500' : ''}`}
          {...props}
        />
      )}
      
      {error && (
        <p className="text-sm text-red-600 flex items-center">
          <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
          {error}
        </p>
      )}
    </div>
  );

  const CheckboxGroup = ({ label, options, field, value, onChange }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {options.map((option) => (
          <label key={option} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={value.includes(option)}
              onChange={(e) => onChange(field, option, e.target.checked)}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="card text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            ¡Formulario Enviado Exitosamente!
          </h2>
          <p className="text-gray-600 mb-8">
            Gracias por completar el formulario de necesidades. Los datos han sido registrados correctamente.
          </p>
          <button 
            onClick={handleReset}
            className="btn-primary flex items-center mx-auto"
          >
            <ArrowPathIcon className="w-5 h-5 mr-2" />
            Enviar Otro Formulario
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <div className="w-16 h-16 bg-fire-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Formulario de Necesidades
        </h1>
        <p className="text-lg text-gray-600">
          🔥 CUERPO DE BOMBEROS - AÑO 2025 🔥
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <div className="w-1 h-6 bg-primary-600 rounded mr-3"></div>
            Información General de la Estación
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Nombre de la Estación"
              type="text"
              value={formData.nombreEstacion}
              onChange={(value) => handleInputChange('nombreEstacion', value)}
              required
              error={errors.nombreEstacion}
            />
            <FormField
              label="Ubicación"
              type="text"
              value={formData.ubicacion}
              onChange={(value) => handleInputChange('ubicacion', value)}
              required
              error={errors.ubicacion}
            />
            <FormField
              label="Teléfono"
              type="tel"
              value={formData.telefono}
              onChange={(value) => handleInputChange('telefono', value)}
              required
              error={errors.telefono}
            />
            <FormField
              label="Email"
              type="email"
              value={formData.email}
              onChange={(value) => handleInputChange('email', value)}
              required
              error={errors.email}
            />
            <FormField
              label="Fecha del Reporte"
              type="date"
              value={formData.fechaReporte}
              onChange={(value) => handleInputChange('fechaReporte', value)}
              required
              error={errors.fechaReporte}
            />
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <div className="w-1 h-6 bg-primary-600 rounded mr-3"></div>
            Personal
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FormField
              label="Total de Personal"
              type="number"
              value={formData.totalPersonal}
              onChange={(value) => handleInputChange('totalPersonal', value)}
              min="0"
            />
            <FormField
              label="Oficiales"
              type="number"
              value={formData.oficiales}
              onChange={(value) => handleInputChange('oficiales', value)}
              min="0"
            />
            <FormField
              label="Bomberos"
              type="number"
              value={formData.bomberos}
              onChange={(value) => handleInputChange('bomberos', value)}
              min="0"
            />
            <FormField
              label="Voluntarios"
              type="number"
              value={formData.voluntarios}
              onChange={(value) => handleInputChange('voluntarios', value)}
              min="0"
            />
            <FormField
              label="Personal Administrativo"
              type="number"
              value={formData.personalAdministrativo}
              onChange={(value) => handleInputChange('personalAdministrativo', value)}
              min="0"
            />
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <div className="w-1 h-6 bg-primary-600 rounded mr-3"></div>
            Equipamiento Actual
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FormField
              label="Vehículos Operativos"
              type="number"
              value={formData.vehiculosOperativos}
              onChange={(value) => handleInputChange('vehiculosOperativos', value)}
              min="0"
            />
            <FormField
              label="Vehículos en Mantenimiento"
              type="number"
              value={formData.vehiculosMantenimiento}
              onChange={(value) => handleInputChange('vehiculosMantenimiento', value)}
              min="0"
            />
            <FormField
              label="Equipos de Rescate"
              type="number"
              value={formData.equiposRescate}
              onChange={(value) => handleInputChange('equiposRescate', value)}
              min="0"
            />
            <FormField
              label="Equipos de Comunicación"
              type="number"
              value={formData.equiposComunicacion}
              onChange={(value) => handleInputChange('equiposComunicacion', value)}
              min="0"
            />
            <FormField
              label="Equipos de Protección"
              type="number"
              value={formData.equiposProteccion}
              onChange={(value) => handleInputChange('equiposProteccion', value)}
              min="0"
            />
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <div className="w-1 h-6 bg-primary-600 rounded mr-3"></div>
            Estado de la Infraestructura
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Estado del Edificio"
              type="select"
              value={formData.estadoEdificio}
              onChange={(value) => handleInputChange('estadoEdificio', value)}
              options={[
                { value: '', label: 'Seleccionar estado' },
                { value: 'excelente', label: 'Excelente' },
                { value: 'bueno', label: 'Bueno' },
                { value: 'regular', label: 'Regular' },
                { value: 'malo', label: 'Malo' },
                { value: 'critico', label: 'Crítico' }
              ]}
            />
            <FormField
              label="Espacio de Almacenamiento"
              type="select"
              value={formData.espacioAlmacenamiento}
              onChange={(value) => handleInputChange('espacioAlmacenamiento', value)}
              options={[
                { value: '', label: 'Seleccionar opción' },
                { value: 'suficiente', label: 'Suficiente' },
                { value: 'insuficiente', label: 'Insuficiente' },
                { value: 'inexistente', label: 'Inexistente' }
              ]}
            />
            <FormField
              label="Instalaciones de Entrenamiento"
              type="select"
              value={formData.instalacionesEntrenamiento}
              onChange={(value) => handleInputChange('instalacionesEntrenamiento', value)}
              options={[
                { value: '', label: 'Seleccionar opción' },
                { value: 'completas', label: 'Completas' },
                { value: 'parciales', label: 'Parciales' },
                { value: 'inexistentes', label: 'Inexistentes' }
              ]}
            />
          </div>
          
          <div className="mt-6">
            <FormField
              label="Necesidades de Reparación"
              type="textarea"
              value={formData.necesidadesReparacion}
              onChange={(value) => handleInputChange('necesidadesReparacion', value)}
              placeholder="Describa las reparaciones necesarias..."
            />
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <div className="w-1 h-6 bg-primary-600 rounded mr-3"></div>
            Necesidades Específicas
          </h2>
          
          <div className="space-y-8">
            <CheckboxGroup
              label="Equipos Especializados Necesarios"
              options={[
                'Equipos de Respiración Autónoma',
                'Equipos de Detección de Gases',
                'Equipos de Rescate en Altura',
                'Equipos de Rescate Acuático',
                'Equipos de Comunicación Avanzada',
                'Equipos de Iluminación'
              ]}
              field="equiposEspecializados"
              value={formData.equiposEspecializados}
              onChange={handleCheckboxChange}
            />

            <CheckboxGroup
              label="Vehículos Necesarios"
              options={[
                'Camión Escalera',
                'Unidad de Rescate',
                'Ambulancia',
                'Camión Cisterna',
                'Vehículo de Comando',
                'Vehículo de Logística'
              ]}
              field="vehiculosNecesarios"
              value={formData.vehiculosNecesarios}
              onChange={handleCheckboxChange}
            />

            <CheckboxGroup
              label="Capacitaciones Requeridas"
              options={[
                'Rescate en Altura',
                'Rescate Acuático',
                'Manejo de Materiales Peligrosos',
                'Primeros Auxilios Avanzados',
                'Liderazgo y Comando',
                'Técnicas de Extinción'
              ]}
              field="capacitacionesRequeridas"
              value={formData.capacitacionesRequeridas}
              onChange={handleCheckboxChange}
            />
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <div className="w-1 h-6 bg-primary-600 rounded mr-3"></div>
            Observaciones y Prioridades
          </h2>
          
          <div className="space-y-6">
            <FormField
              label="Observaciones Generales"
              type="textarea"
              value={formData.observacionesGenerales}
              onChange={(value) => handleInputChange('observacionesGenerales', value)}
              placeholder="Agregue cualquier observación adicional..."
            />
            
            <FormField
              label="Prioridades"
              type="textarea"
              value={formData.prioridades}
              onChange={(value) => handleInputChange('prioridades', value)}
              placeholder="Liste las prioridades en orden de importancia..."
            />
            
            <FormField
              label="Presupuesto Estimado (USD)"
              type="number"
              value={formData.presupuestoEstimado}
              onChange={(value) => handleInputChange('presupuestoEstimado', value)}
              min="0"
              step="1000"
            />
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <div className="w-1 h-6 bg-primary-600 rounded mr-3"></div>
            Documentos y Evidencias
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Documentos de Respaldo"
              type="file"
              onChange={(files) => handleFileChange('documentos', files)}
              accept=".pdf,.doc,.docx,.xls,.xlsx"
              multiple
            />
            <FormField
              label="Fotografías"
              type="file"
              onChange={(files) => handleFileChange('fotos', files)}
              accept="image/*"
              multiple
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            type="button" 
            onClick={handleReset}
            className="btn-secondary flex items-center justify-center"
          >
            <ArrowPathIcon className="w-5 h-5 mr-2" />
            Limpiar Formulario
          </button>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn-primary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Enviando...
              </>
            ) : (
              <>
                <PaperAirplaneIcon className="w-5 h-5 mr-2" />
                Enviar Formulario
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormularioBomberos; 