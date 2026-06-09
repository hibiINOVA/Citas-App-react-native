import { View, Text, Modal, SafeAreaView, Pressable, StyleSheet, ScrollView } from 'react-native'
import React from 'react'

const formatearFecha = (fecha) => {
  try {
    let year, month, day
    if (fecha.includes('-')) {
      [year, month, day] = fecha.split('-')
    } else if (fecha.includes('/')) {
      [day, month, year] = fecha.split('/')
    } else {
      return fecha
    }
    const date = new Date(year, month - 1, day)
    return new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  } catch {
    return fecha
  }
}

const InformacionPaciente = ({ paciente, setPaciente, setModalPaciente }) => {
  return (
    <Modal
      animationType="slide"
      visible={paciente?.id ? true : false}
    >
      <SafeAreaView style={styles.contenedor}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <Text style={styles.titulo}>
            Informacion <Text style={styles.tituloBold}>Paciente</Text>
          </Text>

          <Pressable
            style={styles.btnCerrar}
            onPress={() => {
              setPaciente({})
              setModalPaciente(false)
            }}
          >
            <Text style={styles.btnCerrarTexto}>X CERRAR</Text>
          </Pressable>

          <View style={styles.tarjetaBlanca}>
            
            <View style={styles.campo}>
              <Text style={styles.etiqueta}>NOMBRE:</Text>
              <Text style={styles.valor}>{paciente.paciente}</Text>
            </View>

            <View style={styles.campo}>
              <Text style={styles.etiqueta}>PROPIETARIO:</Text>
              <Text style={styles.valor}>{paciente.propietario}</Text>
            </View>

            <View style={styles.campo}>
              <Text style={styles.etiqueta}>EMAIL:</Text>
              <Text style={styles.valor}>{paciente.email}</Text>
            </View>

            <View style={styles.campo}>
              <Text style={styles.etiqueta}>TELÉFONO:</Text>
              <Text style={styles.valor}>{paciente.telefono}</Text>
            </View>

            <View style={styles.campo}>
              <Text style={styles.etiqueta}>FECHA ALTA:</Text>
              <Text style={styles.valor}>{formatearFecha(paciente.fecha)}</Text>
            </View>

            <View style={styles.campoFinal}>
              <Text style={styles.etiqueta}>SÍNTOMAS:</Text>
              <Text style={styles.valor}>{paciente.sintomas}</Text>
            </View>

          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  contenedor: { 
    backgroundColor: '#FF9800',
    flex: 1 
  },
  scrollContent: {
    paddingBottom: 40
  },
  titulo: { 
    fontSize: 32, 
    fontWeight: '600', 
    textAlign: 'center', 
    marginTop: 20, 
    color: '#FFF' 
  },
  tituloBold: { 
    fontWeight: '900' 
  },
  btnCerrar: { 
    marginTop: 20, 
    marginBottom: 30,
    backgroundColor: '#D95400',
    paddingVertical: 15, 
    marginHorizontal: 30, 
    borderRadius: 8 
  },
  btnCerrarTexto: { 
    color: '#FFF', 
    textAlign: 'center', 
    fontWeight: '900', 
    fontSize: 16, 
    letterSpacing: 1
  },
  tarjetaBlanca: {
    backgroundColor: '#FFF',
    marginHorizontal: 30,
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  campo: { 
    marginBottom: 16 
  },
  campoFinal: { 
    marginBottom: 0
  },
  etiqueta: { 
    color: '#4B5563',
    fontSize: 12, 
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 4
  },
  valor: { 
    color: '#1F2937',
    fontWeight: '700', 
    fontSize: 20,
    lineHeight: 24
  },
})

export default InformacionPaciente