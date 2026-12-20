import React, { useState } from 'react';
import { Dumbbell, Eye, LogIn, Shield, UserCheck, UserPlus, Users } from 'lucide-react';
import ThemeVoiceBar from '../components/ThemeVoiceBar';
import GymInstruments3D from '../components/GymInstruments3D';

/**
 * Welcome & Login / Account Creation page for Gym Book.
 * - Demo button on the left so Sir can view the app without login.
 * - Gym Owner Login & Gym Trainer Login buttons on the same page.
 * - Simple account creation (Name, ID, Password) + live Total Users count button.
 */
export default function WelcomeAuthScreen({
  accounts,
  theme,
  onChangeTheme,
  voiceIndex,
  onChangeVoice,
  onLogin,
  onRegister,
  onDemo,
}) {
  const [mode, setMode] = useState('welcome'); // 'welcome' | 'login' | 'register'
  const [role, setRole] = useState('owner'); // 'owner' | 'trainer'
  const [name, setName] = useState('');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const openLogin = (selectedRole) => {
    setRole(selectedRole);
    setMode('login');
    setError('');
  };

  const openRegister = (selectedRole) => {
    setRole(selectedRole || 'trainer');
    setMode('register');
    setError('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const idTrim = userId.trim();
    const found = accounts.find(
      (a) => a.userId.toLowerCase() === idTrim.toLowerCase() && a.password === password
    );
    if (!found) {
      setError('Invalid ID or password. Create an account first or use Demo.');
      return;
    }
    onLogin(found);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !userId.trim() || !password.trim()) {
      setError('Please fill Name, ID, and Password.');
      return;
    }
    const exists = accounts.some(
      (a) => a.userId.toLowerCase() === userId.trim().toLowerCase()
    );
    if (exists) {
      setError('This User ID already exists. Try another or log in.');
      return;
    }
    const newAccount = {
      id: `acc_${Date.now()}`,
      name: name.trim(),
      userId: userId.trim(),
      password,
      role,
      createdAt: new Date().toISOString(),
    };
    onRegister(newAccount);
  };

  return (
    <div className="app-shell" style={{ justifyContent: 'center', padding: 16 }}>
      <ThemeVoiceBar
        theme={theme}
        onChangeTheme={onChangeTheme}
        voiceIndex={voiceIndex}
        onChangeVoice={onChangeVoice}
      />
      <GymInstruments3D />
      <div className="card" style={{ textAlign: 'center', padding: '22px 16px' }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
            color: '#fff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 10,
          }}
        >
          <Dumbbell size={28} />
        </div>
        <h1 className="section-title" style={{ fontSize: '1.5rem', marginBottom: 4 }}>
          Welcome to Gym Book
        </h1>
        <p className="muted" style={{ margin: '0 0 16px 0' }}>
          Smart onboarding, attendance, fees, exercises &amp; member etiquette for your gym.
        </p>

        {/* Top action bar: Demo button on the left + Total Users count */}
        <div className="row-between" style={{ marginBottom: 16, gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onDemo}
            style={{ borderColor: '#ea580c', color: '#ea580c' }}
          >
            <Eye size={15} />
            Demo (View Without Login)
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openRegister(role)}
            title="Total registered accounts"
          >
            <Users size={15} />
            Users: <strong>{accounts.length}</strong>
          </button>
        </div>

        {mode === 'welcome' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => openLogin('owner')}
            >
              <Shield size={18} />
              Gym Owner Login
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: '100%' }}
              onClick={() => openLogin('trainer')}
            >
              <UserCheck size={18} />
              Gym Trainer Login
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginTop: 4 }}
              onClick={() => openRegister('trainer')}
            >
              <UserPlus size={15} />
              Don&apos;t have an account? Create Account
            </button>
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} style={{ textAlign: 'left', marginTop: 8 }}>
            <div className="row-between" style={{ marginBottom: 10 }}>
              <strong>{role === 'owner' ? 'Gym Owner Login' : 'Gym Trainer Login'}</strong>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setMode('welcome')}
              >
                Back
              </button>
            </div>
            <label className="field-label" htmlFor="login-id">
              User ID
            </label>
            <input
              id="login-id"
              className="input"
              type="text"
              placeholder="Enter your ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />
            <label className="field-label" htmlFor="login-pass">
              Password
            </label>
            <input
              id="login-pass"
              className="input"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="badge badge-danger" style={{ marginBottom: 10 }}>{error}</p>}
            <button type="submit" className="btn btn-primary">
              <LogIn size={17} /> Login to Gym Book
            </button>
            <div style={{ textAlign: 'center', marginTop: 10 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => openRegister(role)}
              >
                <UserPlus size={14} /> Create New Account
              </button>
            </div>
          </form>
        )}

        {mode === 'register' && (
          <form onSubmit={handleRegisterSubmit} style={{ textAlign: 'left', marginTop: 8 }}>
            <div className="row-between" style={{ marginBottom: 10 }}>
              <strong>Create Account</strong>
              <span className="badge badge-good">Total Users: {accounts.length}</span>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <button
                type="button"
                className={`chip ${role === 'owner' ? 'selected' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setRole('owner')}
              >
                Gym Owner
              </button>
              <button
                type="button"
                className={`chip ${role === 'trainer' ? 'selected' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setRole('trainer')}
              >
                Gym Trainer
              </button>
            </div>

            <label className="field-label" htmlFor="reg-name">
              Your Name
            </label>
            <input
              id="reg-name"
              className="input"
              type="text"
              placeholder="e.g., Vaibhav Singh"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <label className="field-label" htmlFor="reg-id">
              Create User ID
            </label>
            <input
              id="reg-id"
              className="input"
              type="text"
              placeholder="e.g., vaibhav01"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />
            <label className="field-label" htmlFor="reg-pass">
              Password
            </label>
            <input
              id="reg-pass"
              className="input"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="badge badge-danger" style={{ marginBottom: 10 }}>{error}</p>}
            <button type="submit" className="btn btn-primary">
              <UserPlus size={17} /> Create Account &amp; Enter
            </button>
            <div style={{ textAlign: 'center', marginTop: 10 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setMode('welcome')}
              >
                Back to Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
