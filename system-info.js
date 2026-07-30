import os from 'node:os';

console.log('Información del sistema:');
console.log('Sistema operativo:', os.type());
console.log('Versión del sistema operativo:', os.release());
console.log('Arquitectura del sistema:', os.arch());
console.log('Memoria total:', os.totalmem());
console.log('Memoria disponible:', os.freemem());
console.log('Nombre del sistema:', os.hostname());
console.log('Número de CPUs:', os.cpus());
console.log('Directorio de inicio del usuario:', os.homedir());
console.log('Directorio temporal del sistema:', os.tmpdir());
console.log('Tiempo de actividad del sistema (en segundos):', os.uptime());
