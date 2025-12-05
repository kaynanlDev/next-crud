import Titulo from "./Titulo";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-2/3 bg-white rounded-2xl flex flex-col ">
      <Titulo titulo="Cadastrar usuário" />
      <div>{children}</div>
    </div>
  );
}
