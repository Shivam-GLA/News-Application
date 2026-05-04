import { Component } from 'react'
import loading from '/loading.gif'

class Spinner extends Component {
    render() {
        return (
            <div className='text-center'>
                <img className='mb-5' src={loading} alt="loading" />
            </div>
        )
    }
}

export default Spinner
