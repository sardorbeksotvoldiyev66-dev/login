import Logo from "../components/Logo";

export default function Home({ onLogout }) {
  return (
    <div className="home">
      <Logo onClick={onLogout} />
      <div className="welcome">
        <h1>Xush kelibsiz, admin!</h1>
        <p className="muted">Tizimga muvaffaqiyatli kirdingiz.</p>
      </div>
    </div>
  );
}