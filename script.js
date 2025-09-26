/*const titulo = document.createElement('h1')
titulo.innerText = "¡Hola, Mundo!"
titulo.style.color = 'blue'

const body = document.querySelector('body')
body.appendChild(titulo) */

const body = document.querySelector('body')
body.style.fontFamily = 'Sora'
body.style.backgroundColor = '#F5F5F5' // Fondo gris claro para toda la página
body.style.margin = '0' // Elimina márgenes por defecto del navegador
body.style.padding = '20px' // Espaciado alrededor de todo el contenido

const main = document.createElement('main')
main.style.display = 'flex' // Contenedor flexbox para centrar contenido
main.style.justifyContent = 'center' // Centra horizontalmente
main.style.alignItems = 'center' // Centra verticalmente
main.style.minHeight = '100vh' // Ocupa toda la altura de la ventana

body.appendChild(main)

// tarjeta
const card = document.createElement('div')
card.style.width = '336px'
card.style.backgroundColor = 'white' // Fondo blanco para la tarjeta
card.style.borderRadius = '16px' // Bordes redondeados para aspecto moderno
card.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)' // Sombra suave para efecto elevado
card.style.overflow = 'hidden' // Recorta contenido que sobresale de los bordes redondeados

// imagen
const img = document.createElement('img')
img.src = './assets/Cactus.jpg'
img.style.width = '100%' // Ancho completo del contenedor
img.style.height = '152px' // Altura fija para consistencia
img.style.objectFit = 'cover' // Mantiene proporción y recorta si es necesario
img.style.display = 'block' // Elimina espacios en blanco debajo de la imagen
card.appendChild(img)

// tag
const tag = document.createElement('div')
tag.style.backgroundColor = '#F2EAFD'
tag.style.color = '#7C19EE'
tag.style.padding = '6px 16px'
tag.style.fontSize = '12px' // Tamaño pequeño para etiqueta
tag.style.fontWeight = '500' // Peso medio para legibilidad
tag.style.display = 'inline-block' // Se ajusta al contenido
tag.style.borderRadius = '20px' // Forma de píldora/cápsula
tag.style.margin = '16px 0 8px 16px' // Espaciado alrededor de la etiqueta
tag.innerText = 'Design'
card.appendChild(tag)

// titulo pequeño
const h3 = document.createElement('h3')
h3.style.color = '#394150'
h3.style.fontSize = '20px' // Tamaño prominente para el título
h3.style.fontWeight = '600' // Peso semi-bold para jerarquía
h3.style.margin = '8px 16px 0 16px' // Espaciado lateral consistente
h3.style.lineHeight = '1.2' // Altura de línea compacta para títulos
h3.innerText = 'Embracing Minimalism'
card.appendChild(h3)

// testo
const texto = document.createElement('p')
texto.style.color= '#6B7280' // Color gris suave para texto secundario
texto.style.fontWeight = '400' // Peso normal para legibilidad
texto.style.fontSize = '14px' // Tamaño estándar para párrafos
texto.style.lineHeight = '1.5' // Altura de línea para mejor lectura
texto.style.margin = '8px 16px 0 16px' // Espaciado consistente con otros elementos
texto.innerText = 'From minimalist sculptures to minimalist paintings, this blog will inspire you to appreciate the beauty that lies in simplicity.'
card.appendChild(texto)

// author
const author = document.createElement('p')
author.style.color = '#6B7280' // Mismo color del texto para consistencia
author.style.fontWeight = '400' // Peso normal
author.style.fontSize = '14px' // Mismo tamaño del texto descriptivo
author.style.margin = '16px 16px 20px 16px' // Espaciado extra superior e inferior
author.textContent = 'Annie Spratt'
card.appendChild(author)

main.appendChild(card)