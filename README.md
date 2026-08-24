# ⚡ PCMatch — Hardware & PC Build Matcher

Plataforma moderna y minimalista desarrollada con **Spring Boot 3**, **Spring Data JPA**, **MySQL / MariaDB** y una interfaz web moderna en HTML5/CSS3/JavaScript.

---

## 🚀 Tecnologías Utilizadas

- **Backend**: Spring Boot 3.3.4 (Java 21)
- **Persistencia**: Spring Data JPA + Hibernate ORM
- **Base de Datos**: MySQL / MariaDB (Driver `com.mysql.cj.jdbc.Driver`)
- **Frontend**: HTML5 Semántico, Vanilla CSS (Design System Minimalista con Glassmorphism y Dark Mode), Vanilla JavaScript con Fetch API.
- **Iconografía y Tipografía**: FontAwesome 6, Plus Jakarta Sans (Google Fonts).

---

## 🗄️ Configuración de Base de Datos MySQL

Archivo: `pcmatch/src/main/resources/application.properties`

```properties
spring.application.name=pcmatch
server.port=8081

# Conexión MySQL / MariaDB
spring.datasource.url=jdbc:mysql://localhost:3308/pcmatch?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=12345678
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
```

---

## ⚙️ Cómo Ejecutar el Proyecto

1. **Asegúrate de que MySQL / MariaDB esté en ejecución** en el puerto correspondiente (por defecto `3308` o `3306`).
2. **Ejecuta la aplicación**:
   ```bash
   cd pcmatch
   .\mvnw.cmd spring-boot:run
   ```
3. **Abre tu navegador**:
   ```
   http://localhost:8081/
   ```

---

## 🔌 Endpoints REST API

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/stats` | Métricas generales y conteo por categoría |
| `GET` | `/api/components` | Lista componentes (soporta `?category=` y `?search=`) |
| `POST` | `/api/components` | Registra un nuevo componente |
| `PUT` | `/api/components/{id}` | Actualiza un componente existente |
| `DELETE` | `/api/components/{id}` | Elimina un componente |
| `GET` | `/api/users` | Obtiene lista de usuarios |
| `POST` | `/api/users` | Registra un nuevo usuario |
| `PUT` | `/api/users/{id}` | Actualiza datos de un usuario |
| `DELETE` | `/api/users/{id}` | Elimina un usuario |
| `GET` | `/api/builds` | Obtiene historial de ensambles de PC |
| `POST` | `/api/builds` | Guarda un ensamble con sus componentes |
| `DELETE` | `/api/builds/{id}` | Elimina un ensamble |

---

## 🎨 Características de la Interfaz

- **Dashboard Principal**: Métricas clave en tiempo real, desglose de inventario y actividad reciente.
- **Catálogo de Componentes**: Búsqueda instantánea, filtrado por categorías (CPU, GPU, RAM, etc.), insignias de especificaciones y modales de edición.
- **Armador de PC Interactivo (Builder)**: Selección paso a paso por slots, cálculo dinámico de precio total, consumo en Watts y sugerencia de fuente de poder.
- **Gestión de Ensambles**: Historial detallado de cotizaciones con vista imprimible.
- **Directorio de Usuarios**: Administración de clientes, técnicos y administradores.
