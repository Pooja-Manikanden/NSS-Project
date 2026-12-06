
import { useAuth0 } from "@auth0/auth0-react";
import { GraduationCap, ShieldCheck } from "lucide-react";

function Login() {
  const { loginWithRedirect, isLoading } = useAuth0();

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <GraduationCap size={34} />
        </div>

        <h1>NSS Document Portal</h1>

        <p className="login-subtitle">
          National Service Scheme
          <br />
          Thiagarajar College of Engineering
        </p>

        <div className="login-divider"></div>

        <h2>Welcome Back!</h2>

        <p className="login-description">
          Sign in to access your NSS documents,
          activities and volunteer records.
        </p>

        <button
          className="login-button"
          onClick={() => loginWithRedirect()}
          disabled={isLoading}
        >
          {isLoading ? "Please wait..." : "Login to NSS Portal"}
        </button>

        <div className="login-security">
          <ShieldCheck size={17} />
          <span>Secure authentication powered by Auth0</span>
        </div>

      </div>
    </div>
  );
}

export default Login;
