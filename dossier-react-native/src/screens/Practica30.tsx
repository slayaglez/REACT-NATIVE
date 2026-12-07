import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';

type Posicion = { lat: number, lon: number, time: number }

// Práctica 30. Historial de ubicaciones
export default function Practica30() {

    const [mensaje, setMensaje] = useState('');
    const [historial, setHistorial] = useState<Posicion[]>([]);


    async function preguntar() {
        const permiso = await Location.requestForegroundPermissionsAsync();
        if (permiso.status == 'granted') {
            setMensaje('Permiso concedido');
            return true;
        }
        setMensaje('Error, no me diste permisos :(')
        return false;
    }

    async function verHistorial() {
        const texto = await AsyncStorage.getItem('historial');
        setHistorial(texto ? JSON.parse(texto) : []);
    }

    function describir(pos: Posicion) {
        const fecha = new Date(pos.time).toLocaleString('es-ES');
        return `${pos.lat.toFixed(5)}, ${pos.lon.toFixed(5)} Fecha: ${fecha}`;
    }

    async function doxear() {
        if (!(await preguntar())) return;

        try {
            const posicion = await Location.getCurrentPositionAsync({})
            setMensaje(`Latitud: ${posicion.coords.latitude}, Longitud: ${posicion.coords.longitude}`)
            const pos: Posicion = { lat: posicion.coords.latitude, lon: posicion.coords.longitude, time: posicion.timestamp };
            // leo lo guardao
            const texto = await AsyncStorage.getItem('historial');
            // paso de texto a array
            const anteriores: Posicion[] = texto ? JSON.parse(texto) : [];
            // lo mismo de antes con el .add()
            const nuevo = [...anteriores, pos];
            // y paso de array a texto y guardo
            await AsyncStorage.setItem('historial', JSON.stringify(nuevo));
            // y confirmo q se guardo
            setMensaje(`Guardada: ${pos.lat}, ${pos.lon}`);
        }
        catch (e) { setMensaje('Error, no pude conseguir tu ubi | ' + e) };
    }

    // aprovechamos que aprendi a usar un flatlist pa mostrar el historial
    return (
        <View style={styles.contenedor}>
            <Text>Práctica 30: Historial de ubicaciones</Text>
            <Button title='Podemos doxearte?' onPress={preguntar}></Button>
            <Button title='Auto-Doxear' onPress={doxear}></Button>
            <Button title="Historial" onPress={verHistorial} />
            <Text>{mensaje}</Text>

            <FlatList
            data={historial}
            keyExtractor={(pos, i) => i.toString()}
            renderItem={({ item }) => <Text>{describir(item)}</Text>}
        />

        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: 'white',
        flex: 1,
        padding: 20,
    },
});
