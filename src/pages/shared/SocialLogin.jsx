import React, { useContext } from 'react';
import AuthContext from '../../context/AuthContex/AuthContext';

const SocialLogin = () => {
    const  {signInWithGoole} = useContext(AuthContext)

    const handleGoogleSignIn = () =>{
        signInWithGoole()
        .then(result =>{
            console.log(result.user);
        })
        .catch(error =>{
            console.log(error.message);
        }
        )
    }
    return (
        
        <div className='m-4'>
            <div className="divider">OR</div>
            <button onClick={handleGoogleSignIn} className='btn'>Google</button>
        </div>
    );
};

export default SocialLogin;