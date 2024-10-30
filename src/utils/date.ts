const dayOfWeek = ["Lun.", "Mar.", "Mer.", "Jeu.", "Vend.", "Sam.", "Dim"];
const monthsOfYear = [
  "Janv.",
  "Fev.",
  "Mar.",
  "Avr.",
  "Mai",
  "Juin",
  "Juil.",
  "Août",
  "Sept.",
  "Octo.",
  "Nov.",
  "Décem.",
];

const formatDay = (day: number) => {
  return `0${day}`.slice(-2);
};

const formatDate = (value: string) => {
  const date = new Date(value.split(" ")[0]);
  return `${formatDay(date.getDate())} ${
    monthsOfYear[date.getMonth()]
  } ${date.getFullYear()}`;
};
export { formatDate, dayOfWeek, monthsOfYear };
