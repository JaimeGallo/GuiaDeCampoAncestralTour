#!/bin/bash

# Inicializar Git si no está inicializado
if [ ! -d ".git" ]; then
    echo "Inicializando Git..."
    git init
fi

# Agregar todos los archivos
echo "Agregando archivos al staging..."
git add .

# Hacer commit inicial
echo "Creando commit inicial..."
git commit -m "Initial commit: Guía al Campo Ancestral Tour - Landing page completa"

# Agregar repositorio remoto
echo "Configurando repositorio remoto..."
git remote add origin https://github.com/JaimeGallo/GuiaalCampoAncestralTour.git

# Subir al repositorio
echo "Subiendo al repositorio..."
git branch -M main
git push -u origin main

echo "¡Proyecto subido exitosamente a GitHub!"
echo "Repositorio: https://github.com/JaimeGallo/GuiaalCampoAncestralTour"
