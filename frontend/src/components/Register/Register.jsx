import { useState, useEffect, useRef } from 'react';

const API_URL = 'http://localhost:3001/api';

const CORRECT_OTP = '1234';

const COUNTRY_CODES = [
    { code: '+880', flag: '\u{1F1E7}\u{1F1E9}', name: 'Bangladesh' },
    { code: '+91',  flag: '\u{1F1EE}\u{1F1F3}', name: 'India' },
    { code: '+1',   flag: '\u{1F1FA}\u{1F1F8}', name: 'United States' },
    { code: '+44',  flag: '\u{1F1EC}\u{1F1E7}', name: 'United Kingdom' },
    { code: '+61',  flag: '\u{1F1E6}\u{1F1FA}', name: 'Australia' },
    { code: '+81',  flag: '\u{1F1EF}\u{1F1F5}', name: 'Japan' },
    { code: '+86',  flag: '\u{1F1E8}\u{1F1F3}', name: 'China' },
    { code: '+971', flag: '\u{1F1E6}\u{1F1EA}', name: 'UAE' },
    { code: '+966', flag: '\u{1F1F8}\u{1F1E6}', name: 'Saudi Arabia' },
    { code: '+60',  flag: '\u{1F1F2}\u{1F1FE}', name: 'Malaysia' },
    { code: '+65',  flag: '\u{1F1F8}\u{1F1EC}', name: 'Singapore' },
    { code: '+92',  flag: '\u{1F1F5}\u{1F1F0}', name: 'Pakistan' },
    { code: '+977', flag: '\u{1F1F3}\u{1F1F5}', name: 'Nepal' },
    { code: '+94',  flag: '\u{1F1F1}\u{1F1F0}', name: 'Sri Lanka' },
    { code: '+49',  flag: '\u{1F1E9}\u{1F1EA}', name: 'Germany' },
    { code: '+33',  flag: '\u{1F1EB}\u{1F1F7}', name: 'France' },
    { code: '+39',  flag: '\u{1F1EE}\u{1F1F9}', name: 'Italy' },
    { code: '+82',  flag: '\u{1F1F0}\u{1F1F7}', name: 'South Korea' },
    { code: '+55',  flag: '\u{1F1E7}\u{1F1F7}', name: 'Brazil' },
    { code: '+7',   flag: '\u{1F1F7}\u{1F1FA}', name: 'Russia' },
    { code: '+234', flag: '\u{1F1F3}\u{1F1EC}', name: 'Nigeria' },
    { code: '+27',  flag: '\u{1F1FF}\u{1F1E6}', name: 'South Africa' },
    { code: '+20',  flag: '\u{1F1EA}\u{1F1EC}', name: 'Egypt' },
    { code: '+62',  flag: '\u{1F1EE}\u{1F1E9}', name: 'Indonesia' },
    { code: '+66',  flag: '\u{1F1F9}\u{1F1ED}', name: 'Thailand' },
    { code: '+84',  flag: '\u{1F1FB}\u{1F1F3}', name: 'Vietnam' },
    { code: '+63',  flag: '\u{1F1F5}\u{1F1ED}', name: 'Philippines' },
    { code: '+90',  flag: '\u{1F1F9}\u{1F1F7}', name: 'Turkey' },
    { code: '+52',  flag: '\u{1F1F2}\u{1F1FD}', name: 'Mexico' },
    { code: '+1',   flag: '\u{1F1E8}\u{1F1E6}', name: 'Canada' },
];

const Register = () => {
    // step: 'gate' (dummy otp) → 'phone' (enter number) → 'verify' (enter sms otp)
    const [step, setStep] = useState('gate');

    // dummy OTP gate
    const [gateOtp, setGateOtp] = useState(['', '', '', '']);
    const [gateError, setGateError] = useState('');
    const gateRef0 = useRef();
    const gateRef1 = useRef();
    const gateRef2 = useRef();
    const gateRef3 = useRef();
    const gateRefs = [gateRef0, gateRef1, gateRef2, gateRef3];

    // phone step
    const [countryCode, setCountryCode] = useState('+880');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [sendingOtp, setSendingOtp] = useState(false);
    const [fullPhone, setFullPhone] = useState('');

    // verify step
    const [smsOtp, setSmsOtp] = useState(['', '', '', '', '', '']);
    const [verifying, setVerifying] = useState(false);
    const smsRef0 = useRef();
    const smsRef1 = useRef();
    const smsRef2 = useRef();
    const smsRef3 = useRef();
    const smsRef4 = useRef();
    const smsRef5 = useRef();
    const smsRefs = [smsRef0, smsRef1, smsRef2, smsRef3, smsRef4, smsRef5];

    // toast
    const [toast, setToast] = useState({ show: false, message: '', type: '' });

    // auto-dismiss toast after 4 seconds
    useEffect(() => {
        if (toast.show) {
            const timer = setTimeout(() => {
                setToast({ show: false, message: '', type: '' });
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [toast.show]);

    // focus first gate OTP input on mount
    useEffect(() => {
        if (step === 'gate') {
            gateRef0.current?.focus();
        }
    }, [step]);

    // focus first SMS OTP input when verify step loads
    useEffect(() => {
        if (step === 'verify') {
            smsRef0.current?.focus();
        }
    }, [step]);

    // ===== GATE OTP handlers =====
    const handleGateChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...gateOtp];
        newOtp[index] = value.slice(-1);
        setGateOtp(newOtp);
        setGateError('');
        if (value && index < 3) {
            gateRefs[index + 1].current?.focus();
        }
    };

    const handleGateKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !gateOtp[index] && index > 0) {
            gateRefs[index - 1].current?.focus();
        }
    };

    const handleGateSubmit = (e) => {
        e.preventDefault();
        const entered = gateOtp.join('');
        if (entered.length < 4) {
            setGateError('Please enter all 4 digits');
            return;
        }
        if (entered === CORRECT_OTP) {
            setStep('phone');
        } else {
            setGateError('Invalid OTP. Try again.');
            setGateOtp(['', '', '', '']);
            gateRef0.current?.focus();
        }
    };

    // ===== PHONE step: send OTP via Twilio backend =====
    const handleSendOtp = async (e) => {
        e.preventDefault();
        const trimmed = phoneNumber.replace(/\s/g, '');

        if (!trimmed || trimmed.length < 6) {
            setToast({ show: true, message: 'Please enter a valid phone number.', type: 'error' });
            return;
        }

        const phone = countryCode + trimmed;
        setSendingOtp(true);

        try {
            const res = await fetch(`${API_URL}/send-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone })
            });

            const data = await res.json();

            if (res.ok) {
                setFullPhone(phone);
                setToast({ show: true, message: 'OTP sent to ' + phone + ' successfully!', type: 'success' });
                setStep('verify');
            } else {
                setToast({ show: true, message: data.error || 'Failed to send OTP.', type: 'error' });
            }
        } catch (error) {
            console.log(error);
            setToast({ show: true, message: 'Server not reachable. Make sure the backend is running.', type: 'error' });
        } finally {
            setSendingOtp(false);
        }
    };

    // ===== VERIFY step: confirm SMS OTP via Twilio backend =====
    const handleSmsChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...smsOtp];
        newOtp[index] = value.slice(-1);
        setSmsOtp(newOtp);
        if (value && index < 5) {
            smsRefs[index + 1].current?.focus();
        }
    };

    const handleSmsKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !smsOtp[index] && index > 0) {
            smsRefs[index - 1].current?.focus();
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        const code = smsOtp.join('');

        if (code.length < 6) {
            setToast({ show: true, message: 'Please enter all 6 digits.', type: 'error' });
            return;
        }

        setVerifying(true);

        try {
            const res = await fetch(`${API_URL}/verify-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: fullPhone, otp: code })
            });

            const data = await res.json();

            if (res.ok) {
                setToast({ show: true, message: 'Registration successful!', type: 'success' });
                // reset everything
                setPhoneNumber('');
                setSmsOtp(['', '', '', '', '', '']);
                setFullPhone('');
                setStep('phone');
            } else {
                setToast({ show: true, message: data.error || 'Verification failed.', type: 'error' });
            }
        } catch (error) {
            console.log(error);
            setToast({ show: true, message: 'Server not reachable. Make sure the backend is running.', type: 'error' });
        } finally {
            setVerifying(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 relative">

            {/* Toast Notification - top right */}
            {toast.show && (
                <div className="fixed top-5 right-5 z-50 animate-slide-in">
                    <div className={`px-5 py-3 rounded-lg shadow-lg text-white text-sm font-medium flex items-center gap-2 ${
                        toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
                    }`}>
                        {toast.type === 'success' ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        )}
                        <span>{toast.message}</span>
                        <button
                            onClick={() => setToast({ show: false, message: '', type: '' })}
                            className="ml-2 hover:opacity-70 cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}

            {/* ========== STEP 1: Dummy OTP Gate ========== */}
            {step === 'gate' && (
                <div className="w-full max-w-sm">
                    <div className="bg-white rounded-2xl shadow-md p-8">
                        <div className="text-center mb-6">
                            <h1 className="text-2xl font-bold text-gray-800">Enter OTP</h1>
                            <p className="text-gray-500 text-sm mt-1">Enter the 4-digit code to continue</p>
                        </div>

                        <form onSubmit={handleGateSubmit}>
                            <div className="flex justify-center gap-3 mb-6">
                                {gateOtp.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={gateRefs[index]}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleGateChange(index, e.target.value)}
                                        onKeyDown={(e) => handleGateKeyDown(index, e)}
                                        className="w-14 h-14 text-center text-2xl font-semibold border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-800 focus:outline-none focus:border-blue-500 focus:bg-white transition"
                                    />
                                ))}
                            </div>

                            {gateError && (
                                <p className="text-red-500 text-sm text-center mb-4">{gateError}</p>
                            )}

                            <button
                                type="submit"
                                className="w-full py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-medium rounded-lg transition cursor-pointer"
                            >
                                Verify
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ========== STEP 2: Phone Number Input ========== */}
            {step === 'phone' && (
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-md p-8">
                        <div className="text-center mb-6">
                            <h1 className="text-2xl font-bold text-gray-800">Register</h1>
                            <p className="text-gray-500 text-sm mt-1">Enter your phone number to receive OTP</p>
                        </div>

                        <form onSubmit={handleSendOtp} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone Number
                                </label>
                                <div className="flex gap-2">
                                    <select
                                        value={countryCode}
                                        onChange={(e) => setCountryCode(e.target.value)}
                                        className="w-40 px-2 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-800 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition cursor-pointer"
                                    >
                                        {COUNTRY_CODES.map((c, i) => (
                                            <option key={`${c.code}-${i}`} value={c.code}>
                                                {c.flag} {c.name} ({c.code})
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="tel"
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        required
                                        placeholder="1234567890"
                                        className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={sendingOtp}
                                className="w-full py-2.5 mt-2 bg-sky-500 hover:bg-sky-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-medium rounded-lg transition flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {sendingOtp ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                        </svg>
                                        <span>Sending OTP...</span>
                                    </>
                                ) : (
                                    'Send OTP'
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ========== STEP 3: Verify SMS OTP ========== */}
            {step === 'verify' && (
                <div className="w-full max-w-sm">
                    <div className="bg-white rounded-2xl shadow-md p-8">
                        <div className="text-center mb-6">
                            <h1 className="text-2xl font-bold text-gray-800">Verify OTP</h1>
                            <p className="text-gray-500 text-sm mt-1">
                                Enter the 6-digit code sent to<br />
                                <span className="font-medium text-gray-700">{COUNTRY_CODES.find(c => c.code === countryCode)?.flag} {fullPhone}</span>
                            </p>
                        </div>

                        <form onSubmit={handleVerifyOtp}>
                            <div className="flex justify-center gap-2 mb-6">
                                {smsOtp.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={smsRefs[index]}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleSmsChange(index, e.target.value)}
                                        onKeyDown={(e) => handleSmsKeyDown(index, e)}
                                        className="w-11 h-12 text-center text-xl font-semibold border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-800 focus:outline-none focus:border-blue-500 focus:bg-white transition"
                                    />
                                ))}
                            </div>

                            <button
                                type="submit"
                                disabled={verifying}
                                className="w-full py-2.5 bg-sky-500 hover:bg-sky-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-medium rounded-lg transition flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {verifying ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                        </svg>
                                        <span>Verifying...</span>
                                    </>
                                ) : (
                                    'Verify & Register'
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setSmsOtp(['', '', '', '', '', '']);
                                    setFullPhone('');
                                    setStep('phone');
                                }}
                                className="w-full py-2 mt-3 text-gray-500 hover:text-gray-700 text-sm font-medium transition cursor-pointer"
                            >
                                Change phone number
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Register;
