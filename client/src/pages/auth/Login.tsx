import { LoginForm } from "../../components/auth/LoginForm";

function Login() {
  return (
    <>
      <title>Iniciar sesión | Roomly</title>
      <section className="flex min-h-[55vh] items-center justify-center py-4 sm:py-8">
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </section>
    </>
  );
}

export default Login;
