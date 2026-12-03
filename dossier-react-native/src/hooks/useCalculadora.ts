// Práctica 11: estado y lógica de la calculadora extraídos de la pantalla
import { useState } from 'react';

export default function useCalculadora() {
  const [pantalla, setPantalla] = useState('0');
    const [anterior, setAnterior] = useState<number | null>(null);
    const [operador, setOperador] = useState<string | null>(null);
    const [nuevo, setNuevo] = useState(true);
  
    const formatear = (n: number) => (isFinite(n) ? String(parseFloat(n.toPrecision(12))) : 'Error');
  
    const calcular = (a: number, b: number, op: string): number => {
      switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case 'X': return a * b;
        case '/': return a / b;
        default: return b;
      }
    };
  
    const pulsarNumero = (n: string) => {
      if (nuevo || pantalla === 'Error') {
        setPantalla(n === '.' ? '0.' : n);
        setNuevo(false);
      } else if (n === '.' && pantalla.includes('.')) {
        return;
      } else {
        setPantalla(pantalla === '0' && n !== '.' ? n : pantalla + n);
      }
    };
  
    const pulsarOperador = (op: string) => {
      const actual = parseFloat(pantalla);
      if (anterior !== null && operador && !nuevo) {
        const resultado = calcular(anterior, actual, operador);
        setPantalla(formatear(resultado));
        setAnterior(resultado);
      } else {
        setAnterior(actual);
      }
      setOperador(op);
      setNuevo(true);
    };
  
    const pulsarIgual = () => {
      if (anterior === null || !operador) return;
      setPantalla(formatear(calcular(anterior, parseFloat(pantalla), operador)));
      setAnterior(null);
      setOperador(null);
      setNuevo(true);
    };
  
    const limpiar = () => {
      setPantalla('0');
      setAnterior(null);
      setOperador(null);
      setNuevo(true);
    };
  
    const cambiarSigno = () => setPantalla(formatear(-parseFloat(pantalla)));
  
    const porcentaje = () => setPantalla(formatear(parseFloat(pantalla) / 100));
  

  return {pantalla, pulsarNumero, pulsarOperador, pulsarIgual, limpiar, cambiarSigno, porcentaje};
}
