import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, Calendar, Settings, Award, Check } from 'lucide-react'

export default function About() {
  const features = [
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Normas rígidas de segurança e compliance com regulamentações DNIT em todos os projetos.',
    },
    {
      icon: Users,
      title: 'Equipe Especializada',
      description: 'Engenheiros e técnicos com vasta experiência em construção rodoviária.',
    },
    {
      icon: Calendar,
      title: 'Prazos Cumpridos',
      description: 'Gestão eficiente de projetos garantindo entrega dentro do cronograma estabelecido.',
    },
    {
      icon: Settings,
      title: 'Tecnologia Avançada',
      description: 'Equipamentos modernos e técnicas inovadoras para pavimentação de alta qualidade.',
    },
  ]

  const stats = [
    { number: '500+', label: 'Quilômetros Construídos', suffix: 'km' },
    { number: '25+', label: 'Anos de Experiência', suffix: 'anos' },
    { number: '100+', label: 'Projetos Concluídos', suffix: 'projetos' },
    { number: '50+', label: 'Equipe Técnica', suffix: 'profissionais' },
  ]

  const certifications = [
    'ISO 9001 - Gestão da Qualidade',
    'ISO 14001 - Gestão Ambiental',
    'OHSAS 18001 - Segurança do Trabalho',
    'Registro CREA Ativo',
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-secondary-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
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
            Sobre a Rodovias Brasil
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
            Construindo o{' '}
            <span className="gradient-text">Futuro</span>
            <br />
            das Rodovias Brasileiras
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Há mais de duas décadas, somos referência nacional em construção rodoviária, 
            conectando cidades e impulsionando o desenvolvimento econômico do país através 
            de infraestrutura de qualidade superior.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-secondary-900">
                Excelência em Infraestrutura Rodoviária
              </h3>
              <p className="text-lg text-secondary-600 leading-relaxed">
                Nossa trajetória começou em 1998 com a visão de transformar a mobilidade 
                no Brasil. Desde então, construímos centenas de quilômetros de rodovias, 
                sempre priorizando qualidade, segurança e sustentabilidade.
              </p>
              <p className="text-lg text-secondary-600 leading-relaxed">
                Utilizamos tecnologia de ponta e metodologias comprovadas para entregar 
                projetos que superam as expectativas de durabilidade e eficiência, 
                contribuindo para o crescimento econômico das regiões atendidas.
              </p>
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-secondary-900">
                Certificações e Compliance
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="p-1 bg-primary-600 rounded-full">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-secondary-700 font-medium text-sm">
                      {cert}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Conheça Nossos Projetos
            </motion.button>
          </motion.div>

          {/* Right Column - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                  }}
                  className="bg-white rounded-2xl p-6 text-center card-shadow border border-gray-100"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-secondary-600 font-medium text-sm leading-tight">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Award Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 text-white text-center"
            >
              <div className="flex justify-center mb-4">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="p-3 bg-white/20 rounded-full"
                >
                  <Award className="w-8 h-8 text-accent-orange" />
                </motion.div>
              </div>
              <h4 className="text-xl font-bold mb-2">
                Prêmio Excelência 2023
              </h4>
              <p className="text-white/90 text-sm">
                Reconhecimento nacional pela qualidade em construção rodoviária
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -10,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                }}
                className="bg-white rounded-2xl p-6 text-center card-shadow border border-gray-100 hover:border-primary-200 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4"
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-secondary-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}