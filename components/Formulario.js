import {
  View, Text, Modal, SafeAreaView, Pressable,
  TextInput, StyleSheet, Alert, Platform
} from 'react-native'
import React, { useState } from 'react'
import { ScrollView } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'

const Formulario = ({ modalVisible, cerrarModal, pacientes, setPacientes }) => {
  const [paciente, setPaciente] = useState("")
  const [propietario, setPropietario] = useState("")
  const [email, setEmail] = useState("")
  const [telefono, setTelefono] = useState("")
  const [fecha, setFecha] = useState(new Date())
  const [mostrarDatePicker, setMostrarDatePicker] = useState(false)
  const [sintomas, setSintomas] = useState("")

  const limpiarFormulario = () => {
    setPaciente("")
    setPropietario("")
    setEmail("")
    setTelefono("")
    setFecha(new Date())
    setSintomas("")
  }

  const handleCancelar = () => {
    limpiarFormulario()
    cerrarModal()
  }

  const handleCita = () => {
    if ([paciente, propietario, email, telefono, sintomas].includes("")) {
      Alert.alert("Error", "Todos los campos son obligatorios")
      return
    }

    const nuevoPaciente = {
      id: Date.now().toString(),
      paciente,
      propietario,
      email,
      telefono,
      fecha: fecha.toISOString().split('T')[0],
      sintomas,
    }

    setPacientes([...pacientes, nuevoPaciente])

    limpiarFormulario()
    cerrarModal()
  }

  const onChangeFecha = (event, selectedDate) => {
    setMostrarDatePicker(Platform.OS === 'ios')
    if (selectedDate) {
      setFecha(selectedDate)
    }
  }

  return (
    <Modal animationType="slide" visible={modalVisible}>
      <SafeAreaView style={styles.formulario}>
        <ScrollView>
          <Text style={styles.titulo}>
            Nueva <Text style={styles.tituloBold}>Cita</Text>
          </Text>

          <Pressable style={styles.btnCancelar} onPress={handleCancelar}>
            <Text style={styles.btnCancelarTexto}>✕ Cancelar</Text>
          </Pressable>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Paciente</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre del paciente"
              placeholderTextColor="#9ca3af"
              value={paciente}
              onChangeText={setPaciente}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre del propietario"
              placeholderTextColor="#9ca3af"
              value={propietario}
              onChangeText={setPropietario}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Email de Contacto</Text>
            <TextInput
              style={styles.input}
              placeholder="email@ejemplo.com"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono de Contacto</Text>
            <TextInput
              style={styles.input}
              placeholder="Tu teléfono"
              placeholderTextColor="#9ca3af"
              keyboardType="phone-pad"
              value={telefono}
              onChangeText={setTelefono}
            />
          </View>

          {/* Date Picker */}
          <View style={styles.campo}>
            <Text style={styles.label}>Fecha de Alta</Text>
            <Pressable
              style={styles.btnFecha}
              onPress={() => setMostrarDatePicker(true)}
            >
              <Text style={styles.btnFechaTexto}>
                  {fecha.toLocaleDateString('es-MX', {
                  year: 'numeric', month: 'long', day: 'numeric'
                })}
              </Text>
            </Pressable>

            {mostrarDatePicker && (
              <DateTimePicker
                value={fecha}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onChangeFecha}
                locale="es-MX"
              />
            )}
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput
              style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
              placeholder="Describe los síntomas"
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={4}
              value={sintomas}
              onChangeText={setSintomas}
            />
          </View>

          <Pressable style={styles.btnNuevaCita} onPress={handleCita}>
            <Text style={styles.btnNuevaCitaTexto}>Guardar Cita</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 30,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 30,
    color: "#FFF",
  },
  tituloBold: { fontWeight: "900" },
  campo: { marginTop: 10, marginHorizontal: 30 },
  label: {
    color: "#FFF",
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  formulario: {
    backgroundColor: "#6D28D9",
    flex: 1,
  },
  btnCancelar: {
    marginVertical: 30,
    backgroundColor: "#5827A4",
    marginHorizontal: 30,
    padding: 15,
    borderRadius: 10,
  },
  btnCancelarTexto: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  },
  btnFecha: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  btnFechaTexto: {
    color: "#374151",
    fontSize: 16,
  },
  btnNuevaCita: {
    marginVertical: 50,
    backgroundColor: "#F59E0B",
    paddingVertical: 15,
    marginHorizontal: 30,
    borderRadius: 10,
  },
  btnNuevaCitaTexto: {
    color: "#5827A4",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  },
})

export default Formulario