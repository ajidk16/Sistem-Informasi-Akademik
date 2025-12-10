import React from 'react'
import { DynamicTooltip } from '.'

export const DemoTooltip = () => {
  return (
    <div>
      <DynamicTooltip content="This is a tooltip" >
        <button>Hover me</button>
      </DynamicTooltip>
    </div>
  )
}
