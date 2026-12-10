import { CreateUserForm } from "../../components/auth/CreateUserForm";

function Register() {
  return (
    <>
      <title>Crear cuenta | Roomly</title>
      <section className="flex min-h-[55vh] items-center justify-center py-4 sm:py-8">
        <div className="w-full max-w-md">
          <CreateUserForm />
        </div>
      </section>
    </>
  );
}

export default Register;
