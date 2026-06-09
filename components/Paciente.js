import { View, Text, Pressable, StyleSheet } from 'react-native'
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

const Paciente = ({ item, setModalVisible, setPaciente, setModalPaciente }) => {
  return (
    <Pressable
      style={styles.contenedor}
      onLongPress={() => {
        setPaciente(item)
        setModalPaciente(true)
      }}
    >
      <View>
        <Text style={styles.etiqueta}>Paciente:</Text>
        <Text style={styles.texto}>{item.paciente}</Text>
        <Text style={styles.fecha}>{formatearFecha(item.fecha)}</Text>

        <View style={styles.acciones}>
          <Pressable
            style={[styles.btn, styles.btnEditar]}
            onPress={() => {
              setModalVisible(true)
              setPaciente(item)
            }}
          >
            <Text style={styles.btnTexto}>Editar</Text>
          </Pressable>

          <Pressable
            style={[styles.btn, styles.btnEliminar]}
            onPress={() => {
              setModalPaciente(true)
              setPaciente(item)
            }}
          >
            <Text style={styles.btnTexto}>Eliminar</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
  },
  etiqueta: {
    color: '#374151',
    fontWeight: '700',
    textTransform: 'uppercase',
    fontSize: 12,
    marginBottom: 4,
  },
  texto: {
    color: '#6D28D9',
    fontWeight: '700',
    fontSize: 20,
  },
  fecha: {
    color: '#6B7280',
    marginTop: 4,
  },
  acciones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  btn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  btnEditar: { backgroundColor: '#FF9800' },
  btnEliminar: { backgroundColor: '#EF4444' },
  btnTexto: {
    color: '#FFF',
    fontWeight: '700',
    textAlign: 'center',
    textTransform: 'uppercase',
    fontSize: 13,
  },
})

export default Paciente