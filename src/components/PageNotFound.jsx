
import { Link } from 'react-router-dom'
import logo from '../assets/pagenotfound.png'

export const PageNotFound = () => {
    return (
        <section>
            <h1>Oops !!! Page Not Found</h1>
            <img src={logo} width={350} height={350} alt="Page Not Found"/>
            <div className='pageNotFound'>
                <Link to="/" className='linkCss' > Go to Word Counter </Link>
            </div>
        </section>
    )
}
