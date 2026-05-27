import { useState } from 'react';
import { useNavigate }
    from 'react-router-dom';

import { login }
    from '../services/authService';

function Login() {
    const [email, setEmail]
        = useState('');

    const [password, setPassword]
        = useState('');

    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();

        console.log({
            email,
            password
        });

        try {
            const response = await login({
                email,
                password
            });

            localStorage.setItem(
                'token',
                response.token
            );

            navigate('/doctors');

        } catch (error) {
            console.log('Full Error:', error);

            console.log('Response Data:',
                error.response?.data
            );

            alert(
                JSON.stringify(
                    error.response?.data
                )
            );
        }
    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-4">

                    <div className="card">

                        <div className="card-body">

                            <h3>
                                Login
                            </h3>

                            <form
                                onSubmit={submit}
                            >

                                <input
                                    className="form-control mb-3"
                                    placeholder="Email"
                                    value={email}
                                    onChange={e =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                />

                                <input
                                    type="password"
                                    className="form-control mb-3"
                                    placeholder="Password"
                                    value={password}
                                    onChange={e =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                />

                                <button
                                    className="btn btn-primary"
                                >
                                    Login
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;