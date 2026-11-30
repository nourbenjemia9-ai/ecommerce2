# ---- Étape 1 : build Maven ----
FROM maven:3.9-eclipse-temurin-11 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -B -q dependency:go-offline || true
COPY src ./src
RUN mvn -B -DskipTests clean package

# ---- Étape 2 : image d'exécution légère ----
FROM eclipse-temurin:11-jre-jammy
WORKDIR /app
COPY --from=build /app/target/ecommerce-app-1.0.0.jar app.jar
EXPOSE 5050
ENTRYPOINT ["java", "-jar", "app.jar"]
