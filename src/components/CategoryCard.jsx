import React from 'react'

export const CategoryCard = (props) => {
const style = {
    card: {
        width: '150px',
        height: '200px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        textAlign: 'center',
        boxShadow: '0 4px 8px rgba (0, 0, 0.1)',
   },
   image: {
    borderRadius: '8px',
    width: '100%',
    height: 'auto',
    marginBottom: '8px'
   },
   title: {
    fontSize: '18px',
    fontweight: 'bold'
   }
}

  return (
    <div style= {style.card}>
        <img style= {style.image} src={props.imgUrl} alt="Baby" />
        <h3 style= {style.title} >{props.title}</h3>
    </div>
  )
}
