const KM_TO_MILES = 0.621371;
const kilometers = 42.5 ;
const hours = 2;
const minutes = 5;
const velocity = 20.4; // velocidad en km/h
const kilometersToMiles = (kilometers) => kilometers * KM_TO_MILES;

const calculateTotalMinutes = (hours, minutes) => hours * 60 + minutes;

const calculateDistance = (speed, time) => speed * time;

const calculateVelocity = (distance, time) => {
  if (time <= 0) return null; // evita dividir por cero
  return distance / time;
};

function convertToMiles() {
  const kilometers = Number(input);

  if (input === "" || kilometers < 0) {
    result.innerText = "Ingresa un número de kilómetros válido.";
    return;
  }

  const miles = kilometersToMiles(kilometers);
  result.innerText = `${kilometers} kilómetros son ${miles.toFixed(2)} millas.`;
}
console.log(kilometersToMiles(kilometers)); // Muestra la conversión de kilómetros a millas
console.log(calculateTotalMinutes(hours, minutes)); // Muestra el total de minutos
console.log(calculateDistance(velocity, calculateTotalMinutes(hours, minutes) / 60)); // Muestra la distancia recorrida
console.log(calculateVelocity(calculateDistance(velocity, calculateTotalMinutes(hours, minutes) / 60), calculateTotalMinutes(hours, minutes) / 60)); // Muestra la velocidad