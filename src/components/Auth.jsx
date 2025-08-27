import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import axios from 'axios';
import { useAppContext } from "../contexts/Context";

function Authentification() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [token, setToken] = useState('');
  const [message, setMessage] = useState('');
  const {setAuthOpen, isLogin, setIsLogin} = useAppContext();
  const [forgotPassword, setForgotPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? 'login' : 'register';
    const data = isLogin ? { email, password } : { email, password, name };

    try {
      const res = await axios.post(`http://localhost:5000/api/auth/${endpoint}`, data);
      setMessage(res.data.msg);
      if (isLogin && res.data.token) {
        setToken(res.data.token);
      }
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Erreur inconnue');
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
      setMessage('Veuillez entrer votre email');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
      setMessage(res.data.msg);
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Erreur lors de la demande de réinitialisation');
    }
  };

  const getProfile = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage(`Profil: ${res.data.msg}`);
    } catch (err) {
      setMessage('Accès non autorisé');
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900/70 bg-opacity-50 z-50">
      <div className="relative w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-lg ">

        <FaTimes className='absolute right-0 top-0 w-10 h-10 p-2 text-gray-400 cursor-pointer hover:text-white' onClick={()=>setAuthOpen(false)}></FaTimes>

        <h2 className="text-2xl font-bold mb-6 text-center text-blue-400"> 
          {forgotPassword ? 'Mot de passe oublié' : isLogin ? 'Connexion' : 'Inscription'}
        </h2>

        <form onSubmit={handleSubmit} className='flex flex-col space-y-3'>
          {!isLogin && !forgotPassword && (
            <div>
              <input type="text" className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nom complet" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}

          {!forgotPassword && (
            <>
              <div>
                <input type="email" className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
              </div>
              <div>
                <input type="password" className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </>
          )}

          {forgotPassword && (
            <div>
              <input type="email"className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Votre email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          )}

          <div className="flex flex-col gap-3">
            {forgotPassword ? (
              <>
                <button type="button" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded cursor-pointer"onClick={handlePasswordReset}> Envoyer le lien de réinitialisation</button>
                <button type="button" className="text-blue-400 hover:text-blue-300 text-sm cursor-pointer" onClick={() => { setForgotPassword(false); setIsLogin(true); }}>Retour à la connexion</button>
              </>
            ) : (
              <>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded cursor-pointer"> {isLogin ? 'Se connecter' : 'S\'inscrire'} </button>

                {token && (
                  <button type="button" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded cursor-pointer" onClick={getProfile}>  Voir mon profil </button>
                )}

                <div className="flex justify-between text-sm">
                  {isLogin ? (
                    <>
                      <button type="button" className="text-blue-400 hover:text-blue-300 cursor-pointer" onClick={() => setIsLogin(!isLogin)}> Créer un compte</button>
                      <button type="button" className="text-blue-400 hover:text-blue-300 cursor-pointer" onClick={() => setForgotPassword(true)} > Mot de passe oublié ?</button>
                    </>
                  ):(
                    <button type="button" className="flex w-full justify-center text-blue-400 hover:text-blue-300 cursor-pointer" onClick={() => setIsLogin(!isLogin)}> Déjà un compte ? Se connecter</button>
                  )}
                </div>
              </>
            )}
          </div>
        </form>

        {message && (
          <p className={`mt-4 text-center text-sm ${ message.includes('Erreur') ? 'text-red-400' : 'text-green-400' }`}> {message} </p>
        )}
      </div>
    </div>
  );
}

export {Authentification};