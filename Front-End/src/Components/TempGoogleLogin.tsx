import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router';

export default function MyLoginComponent() {
    const navigate = useNavigate()
    return (
        <GoogleLogin
            onSuccess={async (credentialResponse) => {
                console.log("Mamy token JWT z Google!", credentialResponse.credential);

                try {
                    const res = await fetch('http://localhost:3000/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ googleToken: credentialResponse.credential }),
                        credentials: 'include',
                    });

                    if (res.status == 200) {
                        navigate("/home")
                    }

                } catch (error) {
                    console.error("Błąd logowania na backendzie:", error);
                }
            }}
            onError={() => {
                console.log('Logowanie Google zakończone błędem');
            }}
        />
    );
}