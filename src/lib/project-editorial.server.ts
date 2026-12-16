import type { ProjectRepo } from './project-paths.js';
export type Editorial = { task: string; status: string; requirements: string[]; start: string[]; reviewedAt: string; releaseNote?: string; sources: {label:string;url:string}[]; release: {url:string;tag:string;prerelease:boolean} | null };
export const projectEditorial: Record<ProjectRepo, Editorial> = {
  "VelocityCopy": {
    "task": "Copiar o mover archivos y gestionar la cola.",
    "status": "Con instaladores publicados",
    "requirements": [
      "Windows 11.",
      "x64 o ARM64 según el equipo."
    ],
    "start": [
      "Descarga el instalador x64 o ARM64 de las publicaciones oficiales.",
      "Comprueba SHA-256 y la procedencia del instalador; el README indica que se distribuye sin firma digital."
    ],
    "reviewedAt": "2026-12-15",
    "releaseNote": "Conserva las transferencias pendientes cuando se cierra la sesión y mejora la compatibilidad con el alto contraste.",
    "sources": [
      {
        "label": "README revisado",
        "url": "https://github.com/ReinierTutoriales/VelocityCopy/blob/94578ee9e3e765ee4b8a6dd9444913766660ee07/README.md"
      }
    ],
    "release": {
      "url": "https://github.com/ReinierTutoriales/VelocityCopy/releases/tag/v1.5.4",
      "tag": "v1.5.4",
      "prerelease": false
    }
  },
  "disk-duplicator": {
    "task": "Repartir los mismos archivos a varios destinos.",
    "status": "Con paquete publicado",
    "requirements": [
      "Windows 10 2004 (19041) o posterior, x64.",
      "Espacio suficiente en cada destino para los archivos seleccionados."
    ],
    "start": [
      "Obtén el ZIP de RepartoCopier y extrae su ejecutable autocontenido.",
      "Selecciona el origen y los destinos. Revisa las rutas antes de comenzar.",
      "Decide si necesitas «Verificar contenido al terminar». La comprobación relee los archivos escritos y añade tiempo a la tarea."
    ],
    "reviewedAt": "2026-12-15",
    "releaseNote": "Cada destino que termina libera su búfer sin esperar al resto; los lectores NVMe pueden compartir lecturas coincidentes.",
    "sources": [
      {
        "label": "README revisado",
        "url": "https://github.com/ReinierTutoriales/disk-duplicator/blob/4d1f9d103f03d30066e8d827d56d0b91840aa694/README.md"
      }
    ],
    "release": {
      "url": "https://github.com/ReinierTutoriales/disk-duplicator/releases/tag/v2.4.0",
      "tag": "v2.4.0",
      "prerelease": false
    }
  },
  "nfdnsvpn": {
    "task": "Filtrar dominios y gestionar conexiones en la TV.",
    "status": "En desarrollo; distribución por Actions",
    "requirements": [
      "Android TV o Google TV con permiso para una VPN local.",
      "Android 10 o posterior para las opciones de vigilancia por aplicación documentadas."
    ],
    "start": [
      "Sigue las instrucciones del README para obtener el APK desde una ejecución correcta de Actions. GitHub puede pedir iniciar sesión para descargar artefactos.",
      "Instala y abre NF DNS VPN. Pulsa el botón principal y concede el permiso de VPN de Android.",
      "Consulta el estado. Para ajustar proveedores, listas o aplicaciones, entra en Opciones; los cambios pendientes se aplican desde esa pantalla."
    ],
    "reviewedAt": "2026-10-16",
    "sources": [
      {
        "label": "README revisado",
        "url": "https://github.com/ReinierTutoriales/nfdnsvpn/blob/2702fbb23ea64d888fc6f49019e3df479b242be5/README.md"
      }
    ],
    "release": null
  },
  "VireoLumaTV-browser": {
    "task": "Navegar por páginas web con el mando del televisor.",
    "status": "Con APK publicado",
    "requirements": [
      "Android TV, Google TV o TV box con Android 7.0 o posterior.",
      "El modo incógnito requiere Android 9 o posterior.",
      "Selecciona arm64-v8a, armeabi-v7a o x86_64 según el dispositivo."
    ],
    "start": [
      "Consulta las notas y descarga el APK compatible.",
      "Instala y abre el navegador con el mando."
    ],
    "reviewedAt": "2026-12-15",
    "releaseNote": "El banner del lanzador usa un fondo negro completo. Los iconos internos y el logo de Acerca de mantienen la transparencia.",
    "sources": [
      {
        "label": "README revisado",
        "url": "https://github.com/ReinierTutoriales/VireoLumaTV-browser/blob/d5bcc70ad38746e6b97732cbe0a08db29ab79e61/README.md"
      }
    ],
    "release": {
      "url": "https://github.com/ReinierTutoriales/VireoLumaTV-browser/releases/tag/v3.1.7",
      "tag": "v3.1.7",
      "prerelease": false
    }
  },
  "W11DownloaderPro": {
    "task": "Descargar archivos HTTP/HTTPS desde la consola.",
    "status": "Versión preliminar publicada",
    "requirements": [
      "Windows 11 para el uso documentado.",
      "Una URL HTTP/HTTPS; la reanudación necesita soporte del servidor.",
      "Hash SHA-256 esperado si quieres comprobar la integridad."
    ],
    "start": [
      "Consulta las instrucciones y la versión preliminar: sus funciones pueden diferir del código en desarrollo.",
      "Desde una terminal, indica la URL y el archivo de salida con la sintaxis del README.",
      "Para reanudar, conserva el estado parcial y repite el comando compatible. Consulta la guía de descargas para conocer sus límites."
    ],
    "reviewedAt": "2026-10-16",
    "sources": [
      {
        "label": "README revisado",
        "url": "https://github.com/ReinierTutoriales/W11DownloaderPro/blob/b12835bd277b634e5408c819aa6cc71859e02bb0/README.md"
      }
    ],
    "release": {
      "url": "https://github.com/ReinierTutoriales/W11DownloaderPro/releases/tag/v0.0.1",
      "tag": "v0.0.1",
      "prerelease": true
    }
  },
  "ColorFix": {
    "task": "Investigar el modo oscuro en aplicaciones Win32.",
    "status": "Prototipo experimental",
    "requirements": [
      "Windows 11; consulta las arquitecturas y etapas de validación del README.",
      "Windhawk para la validación inicial; no hay un instalador general verificado."
    ],
    "start": [
      "Lee el alcance del prototipo y la documentación de Windhawk del repositorio.",
      "Consulta las instrucciones de compilación y validación para tu arquitectura.",
      "Trátalo como un proyecto de investigación: no se presenta como una solución universal para todas las aplicaciones."
    ],
    "reviewedAt": "2026-10-16",
    "sources": [
      {
        "label": "README revisado",
        "url": "https://github.com/ReinierTutoriales/ColorFix/blob/b30a1e4a09fd66cbca088356ee4588f60fbaf84c/README.md"
      }
    ],
    "release": null
  },
  "VireoFlux-TV": {
    "task": "Reproducir YouTube con el mando.",
    "status": "Con APK publicado",
    "requirements": [
      "Android TV o Google TV.",
      "APK ARM de 32 bits (armeabi-v7a)."
    ],
    "start": [
      "Consulta la publicación y sus requisitos.",
      "Comprueba el SHA-256 y las instrucciones antes de instalar."
    ],
    "reviewedAt": "2026-12-15",
    "releaseNote": "La publicación ofrece un APK ARM de 32 bits, checksum SHA-256 y huella del certificado para comprobar la descarga.",
    "sources": [
      {
        "label": "README revisado",
        "url": "https://github.com/ReinierTutoriales/VireoFlux-TV/blob/dfc713ccb4489cf87ec3bf3a71cb47f58f98d7d6/README.md"
      }
    ],
    "release": {
      "url": "https://github.com/ReinierTutoriales/VireoFlux-TV/releases/tag/v0.1.12",
      "tag": "v0.1.12",
      "prerelease": false
    }
  }
};
