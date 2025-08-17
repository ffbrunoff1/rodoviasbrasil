import React from 'react'
import { motion } from 'framer-motion'
import { Construction, Truck, Shield, Settings, Map, Calendar, Check, Star } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Construction,
      title: 'Construção de Rodovias',
      description: 'Projetos completos de construção rodoviária, desde terraplenagem até pavimentação final.',
      features: ['Pavimentação Asfáltica', 'Terraplenagem', 'Drenagem', 'Sinalização'],
      highlight: 'Nosso serviço principal',
    },
    {
      icon: Settings,
      title: 'Manutenção Rodoviária',
      description: 'Serviços especializados de manutenção preventiva e corretiva para preservar a qualidade das vias.',
      features: ['Recapeamento', 'Tapa-buracos', 'Limpeza de Drenagem', 'Pintura de Sinalização'],
      highlight: 'Pós-construção',
    },
    {
      icon: Map,
      title: 'Estudos e Projetos',
      description: 'Elaboração de estudos técnicos e projetos executivos para obras rodoviárias.',
      features: ['Projeto Geométrico', 'Estudos de Tráfego', 'Análise Ambiental', 'Orçamentação'],
      highlight: 'Fase inicial',
    },
    {
      icon: Truck,
      title: 'Logística de Obras',
      description: 'Gestão completa da logística de materiais e equipamentos para obras rodoviárias.',
      features: ['Transporte de Materiais', 'Gestão de Equipamentos', 'Controle de Qualidade', 'Cronograma'],
      highlight: 'Suporte operacional',
    },
  ]

  const processSteps = [
    {
      number: '01',
      title: 'Análise e Planejamento',
      description: 'Estudos preliminares, levantamento topográfico e análise de viabilidade técnica.',
    },
    {
      number: '02',
      title: 'Projeto Executivo',
      description: 'Desenvolvimento detalhado do projeto com especificações técnicas completas.',
    },
    {
      number: '03',
      title: 'Execução da Obra',
      description: 'Construção seguindo rigorosamente as normas técnicas e cronograma estabelecido.',
    },
    {
      number: '04',
      title: 'Entrega e Garantia',
      description: 'Finalização com testes de qualidade e período de garantia da obra executada.',
    },
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-construction-pattern opacity-5"></div>
      
      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4"
          >
            Nossos Serviços
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
            Soluções Completas em{' '}
            <span className="gradient-text">Infraestrutura</span>
            <br />
            Rodoviária
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Oferecemos um portfólio completo de serviços especializados em construção 
            rodoviária, desde o planejamento inicial até a entrega final da obra.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -10,
                  boxShadow: '0 25px 50px rgba(0,0,0,0.15)'
                }}
                className="bg-white rounded-2xl p-8 card-shadow border border-gray-100 hover:border-primary-200 transition-all duration-300 relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-50 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
                
                {/* Highlight Badge */}
                <div className="absolute top-6 right-6">
                  <span className="inline-block px-3 py-1 bg-accent-orange text-white text-xs font-medium rounded-full">
                    {service.highlight}
                  </span>
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-6 relative z-10"
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-secondary-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 + featureIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3"
                      >
                        <div className="p-1 bg-primary-600 rounded-full">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-secondary-700 font-medium text-sm">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToContact}
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:shadow-lg mt-auto"
                  >
                    Solicitar Orçamento
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-secondary-50 to-primary-50 rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Nosso Processo de{' '}
              <span className="gradient-text">Trabalho</span>
            </h3>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Metodologia comprovada que garante excelência em cada etapa do projeto rodoviário.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center relative"
              >
                {/* Step Number */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 text-white text-xl font-bold rounded-2xl mb-4 relative z-10"
                >
                  {step.number}
                </motion.div>

                {/* Connecting Line (except last item) */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-primary-200 transform translate-x-8">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                      viewport={{ once: true }}
                      className="h-full bg-primary-600 origin-left"
                    />
                  </div>
                )}

                <h4 className="text-lg font-bold text-secondary-900 mb-3">
                  {step.title}
                </h4>
                <p className="text-secondary-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quality Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 card-shadow border border-gray-100 max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="p-4 bg-gradient-to-br from-accent-orange to-accent-yellow rounded-2xl"
              >
                <Shield className="w-12 h-12 text-white" />
              </motion.div>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-secondary-900 mb-4">
              Garantia de Qualidade Total
            </h3>
            <p className="text-lg text-secondary-600 mb-6 max-w-2xl mx-auto">
              Todas as nossas obras possuem garantia de qualidade e seguem rigorosamente 
              as normas técnicas do DNIT e especificações do projeto.
            </p>
            <div className="flex justify-center space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Star className="w-6 h-6 text-accent-yellow fill-current" />
                </motion.div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
              className="btn-primary"
            >
              Fale Conosco
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}