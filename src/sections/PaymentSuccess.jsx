import { useEffect } from 'react';

const PaymentSuccess = () => {
    useEffect(() => {
        // 1. Log for debugging
        console.log("Payment successful! Redirecting to Eccentro App...");

        // 2. The Trigger: This is the 'Deep Link' that wakes up your Flutter app
        const deepLink = "eccentro://payment-success";

        // 3. Execution:
        // We use a small timeout to ensure the browser has finished loading the page
        // before attempting to break away to the native app.
        const timer = setTimeout(() => {
            window.location.href = deepLink;
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Payment Verified!</h2>
                <p style={styles.text}>We are redirecting you back to the app...</p>
                <div style={styles.loader}></div>
                <a href="eccentro://payment-success" style={styles.link}>
                    Click here if you are not redirected automatically
                </a>
            </div>
        </div>
    );
};

// Quick inline styles for a professional look
const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f4f7f6' },
    card: { textAlign: 'center', padding: '40px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
    title: { color: '#2ecc71', marginBottom: '10px' },
    text: { color: '#555', marginBottom: '20px' },
    link: { color: '#3498db', textDecoration: 'underline', fontSize: '14px', marginTop: '20px', display: 'block' },
    loader: { border: '4px solid #f3f3f3', borderTop: '4px solid #2ecc71', borderRadius: '50%', width: '30px', height: '30px', animation: 'spin 2s linear infinite', margin: '0 auto' }
};

export default PaymentSuccess;