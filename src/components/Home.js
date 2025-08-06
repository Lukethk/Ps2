import React from 'react';
import { Link } from 'react-router-dom';
import { 
  DocumentTextIcon, 
  ClockIcon, 
  ShieldCheckIcon,
  UserGroupIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const Home = () => {
  const features = [
    {
      icon: DocumentTextIcon,
      title: 'Formulario Digital',
      description: 'Complete el formulario de necesidades de manera digital y eficiente.'
    },
    {
      icon: ClockIcon,
      title: 'Historial Completo',
      description: 'Acceda al historial de todos los formularios enviados anteriormente.'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Datos Seguros',
      description: 'Sus datos están protegidos con las mejores medidas de seguridad.'
    },
    {
      icon: UserGroupIcon,
      title: 'Gestión Centralizada',
      description: 'Sistema centralizado para la gestión de necesidades del cuerpo de bomberos.'
    }
  ];

  const stats = [
    { label: 'Formularios Enviados', value: '1,234', icon: DocumentTextIcon },
    { label: 'Departamentos Activos', value: '45', icon: UserGroupIcon },
    { label: 'Tiempo Promedio', value: '5 min', icon: ClockIcon },
    { label: 'Satisfacción', value: '98%', icon: ChartBarIcon }
  ];

  return (
    <div className="space-y-16">

      <section className="text-center py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-20 h-20 bg-fire-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Formulario de Necesidades
              <span className="text-fire-600 block">Cuerpo de Bomberos 2025</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Sistema digital para la gestión y seguimiento de las necesidades del cuerpo de bomberos. 
              Complete formularios de manera eficiente y acceda al historial completo.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/formulario"
              className="btn-primary text-lg px-8 py-4 flex items-center justify-center"
            >
              <DocumentTextIcon className="w-6 h-6 mr-2" />
              Enviar Formulario
            </Link>
            <Link
              to="/historial"
              className="btn-secondary text-lg px-8 py-4 flex items-center justify-center"
            >
              <ClockIcon className="w-6 h-6 mr-2" />
              Ver Historial
            </Link>
          </div>
        </div>
      </section>


      <section className="py-12 bg-white rounded-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      <section className="py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Características Principales
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nuestro sistema ofrece herramientas avanzadas para la gestión eficiente 
              de las necesidades del cuerpo de bomberos.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card hover:shadow-lg transition-shadow duration-300">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      <section className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-8 md:p-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿Listo para comenzar?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Complete el formulario de necesidades ahora mismo y contribuya a mejorar 
            la eficiencia del cuerpo de bomberos.
          </p>
          <Link
            to="/formulario"
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center"
          >
            <DocumentTextIcon className="w-5 h-5 mr-2" />
            Comenzar Ahora
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home; 