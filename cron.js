import axios from "axios";

async function main() {
  const url = "https://empleados-back-production.up.railway.app/email/send-monthly-report";

  try {
    console.log("Ejecutando cron mensual...");

    const response = await axios.get(url);

    console.log("Respuesta:", response.data);
    console.log("Cron finalizado correctamente");
  } catch (error) {
    console.error("Error ejecutando cron:", error.message);
  } finally {
    process.exit(0);
  }
}

main();
