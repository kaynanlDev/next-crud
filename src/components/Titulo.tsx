interface TituloProps {
  titulo: string;
}

export default function Titulo({ titulo }: TituloProps) {
  return (
    <div className="p-6">
      <h1 className="pb-2 text-gray-800 text-2xl font-bold">{titulo}</h1>
      <hr />
    </div>
  );
}
