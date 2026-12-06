import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function MainScreen() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  const [pay, setPay] = useState(0);
  const [overtimePay, setOvertimePay] = useState(0);
  const [tax, setTax] = useState(0);
  const [error, setError] = useState('');

  function calculate() {
    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    if (hours === '' || rate === '' || taxRate === '') {
      setError('Enter all fields');
      return;
    }

    if (isNaN(h) || isNaN(r) || isNaN(t)) {
      setError('Numbers only');
      return;
    }

    if (h < 0 || r < 0 || t < 0 || t > 1) {
      setError('Invalid number');
      return;
    }

    let regularPay = 0;
    let otPay = 0;

    if (h <= 40) {
      regularPay = h * r;
      otPay = 0;
    } else {
      regularPay = 40 * r;
      otPay = (h - 40) * r * 1.5;
    }

    const taxAmount = regularPay * t;

    setError('');
    setPay(regularPay);
    setOvertimePay(otPay);
    setTax(taxAmount);
  }

  return (
    <View style={styles.container}>
      <Text>Hours</Text>
      <TextInput style={styles.input} value={hours} onChangeText={setHours} />

      <Text>Hourly Rate</Text>
      <TextInput style={styles.input} value={rate} onChangeText={setRate} />

      <Text>Tax Rate (like 0.18)</Text>
      <TextInput style={styles.input} value={taxRate} onChangeText={setTaxRate} />

      <Button title="Calculate" onPress={calculate} />

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Text>Pay: ${pay.toFixed(2)}</Text>
      <Text>Overtime Pay: ${overtimePay.toFixed(2)}</Text>
      <Text>Total Pay: ${(pay + overtimePay).toFixed(2)}</Text>
      <Text>Tax: ${tax.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderWidth: 1,
    padding: 8,
    marginBottom: 12,
  },
  error: {
    color: 'red',
    marginVertical: 8,
  },
});
