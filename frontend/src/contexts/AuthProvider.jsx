import { AuthContext } from './AuthContext';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '../firebase.init';

const AuthProvider = ({ children }) => {

    const setupRecaptcha = (elementId) => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, elementId, {
                size: 'invisible',
            });
        }
        return window.recaptchaVerifier;
    };

    const sendOtp = (phoneNumber, elementId) => {
        const appVerifier = setupRecaptcha(elementId);
        return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
    };

    const userInfo = {
        sendOtp
    };

    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;
