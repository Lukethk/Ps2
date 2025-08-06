import React from 'react';
import { Link } from 'react-router-dom';
import { 
  DocumentTextIcon, 
  ClockIcon
} from '@heroicons/react/24/outline';

const Home = () => {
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