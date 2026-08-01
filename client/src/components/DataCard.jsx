import React from 'react'

const DataCard = (props) => {
  return (
    <div>
    <h3>Address: {props.address}</h3>
    <h5>Timezone: {props.timezone}</h5>
  </div>
  )
}

export default DataCard