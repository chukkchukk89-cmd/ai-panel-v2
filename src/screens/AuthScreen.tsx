
import React, { useState, useEffect, useRef } from 'react';

// Augment the window object to include the google object from the GSI script
declare global {
  interface Window {
    google: any;
  }
}

// --- TYPE DEFINITIONS ---
export interface User {
  email: string;
}

// --- SCREEN COMPONENTS ---

export const AuthScreen: React.FC<{ onLogin: (user: User, remember: boolean) => void }> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const googleButtonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleGoogleCredentialResponse = (response: any) => {
    try {
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      
      const { email } = JSON.parse(jsonPayload);
      if (email) {
        onLogin({ email }, rememberMe);
      } else {
        setError("Could not retrieve email from Google Sign-In. Please try again.");
      }
    } catch (e) {
      console.error("Error decoding JWT:", e);
      setError("An error occurred during Google Sign-In.");
    }
  };

  useEffect(() => {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.initialize({
        client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
        callback: handleGoogleCredentialResponse,
      });
      if (googleButtonRef.current) {
        window.google.accounts.id.renderButton(
          googleButtonRef.current,
          { theme: 'outline', size: 'large', type: 'standard', text: 'continue_with', width: '336' } 
        );
      }
    }
  }, []);
  

  const usersKey = 'aiPanelUsers';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem(usersKey) || '{}');

    if (isLogin) {
        const user = storedUsers[email];
        if (user && user.password === `hashed_${password}`) { 
            onLogin({ email }, rememberMe);
        } else {
            setError('Invalid email or password.');
        }
    } else {
        if (storedUsers[email]) {
            setError('An account with this email already exists.');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }
        const newUser = { password: `hashed_${password}` };
        const updatedUsers = { ...storedUsers, [email]: newUser };
        localStorage.setItem(usersKey, JSON.stringify(updatedUsers));
        onLogin({ email }, rememberMe);
    }
  };

  const welcomeText = "Welcome to the AI Panel. I am the Maestro. Please identify yourself to begin.";

  return (
    <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
      <div 
        className={`w-full max-w-md transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
      >
        <div className="relative bg-black/20 p-6 rounded-lg mb-6 shadow-lg backdrop-blur-sm">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 transform w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-[16px] border-b-black/20"></div>
            <p className="text-center text-gray-300">
                {welcomeText}
            </p>
        </div>

        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-700/50 p-8 rounded-2xl shadow-2xl">
          <h2 className="text-2xl font-bold text-center text-white mb-6">
            {isLogin ? 'Member Login' : 'Create Account'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-400 text-sm font-bold mb-2">Email Address</label>
              <input 
                type="email" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-required="true"
                className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="you@example.com"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-400 text-sm font-bold mb-2">Password</label>
              <input 
                type="password" 
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                aria-required="true"
                className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="••••••••"
              />
            </div>
             <div className="flex items-center justify-between mb-6">
                <label htmlFor="rememberMe" className="flex items-center text-sm text-gray-400 cursor-pointer">
                    <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-cyan-600 bg-gray-700 border-gray-600 rounded focus:ring-cyan-500 focus:ring-offset-gray-900"
                    />
                    <span className="ml-2">Remember this device</span>
                </label>
            </div>
            {error && <p role="alert" className="text-red-400 text-xs text-center mb-4">{error}</p>}
            <button
              type="submit"
              className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-cyan-500/40 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
            >
              {isLogin ? 'Login' : 'Register'}
            </button>
          </form>

          <div className="relative flex items-center my-4">
            <div className="flex-grow border-t border-gray-600"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">OR</span>
            <div className="flex-grow border-t border-gray-600"></div>
          </div>
          
          <div className="flex justify-center">
            <div ref={googleButtonRef} className="w-[336px]"></div>
          </div>

          <p className="text-center text-gray-400 text-sm mt-6">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="text-cyan-400 hover:underline ml-2 font-semibold">
              {isLogin ? 'Register' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
};

export default AuthScreen;
