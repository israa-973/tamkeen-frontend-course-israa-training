import React from 'react'
import { Container } from './UI/Container'

const Footer = () => {
  return (
    <div className='mt-30'>

        <Container>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                <div className='p-4'>COl 1</div>
                <div className='p-4'>COl 2</div>
                <div className='p-4'>COl 3</div>
                <div className='p-4'>COl 4</div>
            </div>
        </Container>
    </div>
  )
}

export default Footer