import { Box } from '@mui/material'
import React from 'react'
import LocationFilter from '../FilterComponents/LocationFilter'
import TypeFilter from '../FilterComponents/TypeFilter'

function CompanyFilters() {
  return (
    <Box>
        <LocationFilter/>
        <TypeFilter/>
    </Box>
  )
}

export default CompanyFilters