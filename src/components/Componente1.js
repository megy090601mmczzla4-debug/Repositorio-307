import React from 'react'

const Componente1 = (props) => {
return (
    <div>
        <h1>Componente Uno</h1>
        <p>Este es el contenido del omponente Uno</p>
        <li>Nombre: <strong>{props.Nombre}</strong></li>
        <li>Apellido Paterno: <strong>{props.ApellidoP}</strong></li>
        <li>Apellido Materno: <strong>{props.ApellidoM}</strong></li>
    </div>
)
}

export default Componente1
