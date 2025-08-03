
import { motion } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { Torus, Float, MeshDistortMaterial } from "@react-three/drei"
import { Suspense, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"
import { Code, Database, Globe, Zap, Users, ArrowRight } from "lucide-react"

function ServicesTorus() {
  const torusRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (torusRef.current) {
      torusRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.3
      torusRef.current.rotation.y = state.clock.elapsedTime * 0.4
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <Torus ref={torusRef} args={[1, 0.4, 16, 100]} position={[0, 0, -2]}>
        <MeshDistortMaterial
          color="#ec4899"
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0}
          metalness={0.8}
        />
      </Torus>
    </Float>
  )
}

export default function ServicesSection() {
  const services = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Full Stack Web Development",
      description:
        "End-to-end web application development using modern technologies like React, Node.js, NestJS, and cutting-edge web frameworks.",
      features: ["Responsive Design", "API Development", "Database Integration", "Performance Optimization"],
      gradient: "from-blue-500 to-cyan-600",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Backend & API Development",
      description:
        "Scalable backend solutions with RESTful APIs, modern architecture using Node.js, NestJS, and database optimization.",
      features: ["RESTful APIs", "Modern Architecture", "Database Design", "Cloud Integration"],
      gradient: "from-purple-500 to-indigo-600",
      bgGradient: "from-purple-500/10 to-indigo-500/10",
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Frontend Development",
      description: "Modern, interactive user interfaces with React, TypeScript, and cutting-edge frontend technologies.",
      features: ["React", "TypeScript", "State Management", "UI/UX Implementation"],
      gradient: "from-orange-500 to-red-600",
      bgGradient: "from-orange-500/10 to-red-500/10",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimization",
      description:
        "Application performance tuning, code optimization, and scalability improvements for existing projects.",
      features: ["Code Optimization", "Performance Audits", "Scalability Solutions", "Load Testing"],
      gradient: "from-yellow-500 to-orange-600",
      bgGradient: "from-yellow-500/10 to-orange-500/10",
    },
  ]

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-gray-800 overflow-hidden">
      {/* 3D Background - Hidden on mobile */}
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-64 h-64 sm:w-96 sm:h-96 opacity-20 hidden lg:block">
        <Canvas>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <ServicesTorus />
          </Suspense>
        </Canvas>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-pink-900/30 text-pink-300 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6 border border-pink-500/30"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" />
            My Services
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          >
            What I Offer
          </motion.h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive software development services to help bring your ideas to life with modern technologies and
            best practices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100, rotateX: -30 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                rotateY: 2,
                boxShadow: "0 30px 60px rgba(0,0,0,0.3)",
              }}
              className={`backdrop-blur-sm bg-gradient-to-br ${service.bgGradient} bg-gray-800/50 border border-gray-700/50 rounded-3xl p-6 sm:p-8 shadow-2xl hover:border-gray-600/50 transition-all duration-500`}
            >
              {/* Service Header */}
              <div className="flex items-center mb-4 sm:mb-6">
                <motion.div
                  className={`p-3 sm:p-4 rounded-2xl bg-gradient-to-r ${service.gradient} mr-4`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(236, 72, 153, 0.3)",
                      "0 0 40px rgba(236, 72, 153, 0.6)",
                      "0 0 20px rgba(236, 72, 153, 0.3)",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                >
                  {service.icon}
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2">{service.title}</h3>
                </div>
              </div>

              {/* Service Description */}
              <motion.p
                className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                viewport={{ once: true }}
              >
                {service.description}
              </motion.p>

              {/* Service Features */}
              <div className="space-y-2 sm:space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <motion.div
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + featureIndex * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <motion.div
                      className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full flex-shrink-0`}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: featureIndex * 0.2 }}
                    />
                    <span className="text-gray-300 text-sm sm:text-base">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                  y: -2,
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 text-sm sm:text-base`}
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12 sm:mt-16"
        >
          <motion.div
            className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Ready to Start Your Project?</h3>
            <p className="text-gray-300 mb-6 text-sm sm:text-base">
              Let's discuss your requirements and create something amazing together. I'm available for both short-term
              projects and long-term collaborations.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl font-semibold hover:from-pink-700 hover:to-purple-700 transition-all duration-300 text-sm sm:text-base"
              >
                <Users className="w-4 h-4" />
                Let's Talk
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 px-6 py-3 border border-pink-500 text-pink-400 rounded-xl font-semibold hover:bg-pink-500/10 transition-all duration-300 text-sm sm:text-base"
              >
                <Code className="w-4 h-4" />
                View Portfolio
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
