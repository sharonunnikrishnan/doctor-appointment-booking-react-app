import { useState } from 'react';
import { login } from '../services/authService';

function Login() {
    const [email, setEmail] =
        useState('');

    const [password, setPassword] =
        useState('');

    const submit = async e => {
        e.preventDefault();

        const response =
            await login({
                email,
                password
            });

        localStorage.setItem(
            'token',
            response.token
        );
    };

    return (
        <form onSubmit={submit}>
            <input
                value={email}
                onChange={e =>
                    setEmail(
                        e.target.value
                    )
                }
            />

            <input
                type="password"
                value={password}
                onChange={e =>
                    setPassword(
                        e.target.value
                    )
                }
            />

            <button>
                Login
            </button>
        </form>
    );
}

export default Login;