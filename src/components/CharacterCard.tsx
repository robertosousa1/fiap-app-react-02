type Props = {
  character: {
    name: string;
    gender: string;
    birth_year: string;
    height: string;
    mass: string;
  };
};

export default function CharacterCard({ character }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">
      <h2 className="text-xl font-bold mb-2">{character.name}</h2>
      <ul className="text-sm space-y-1">
        <li>
          <strong>Gênero:</strong> {character.gender}
        </li>
        <li>
          <strong>Nascimento:</strong> {character.birth_year}
        </li>
        <li>
          <strong>Altura:</strong> {character.height} cm
        </li>
        <li>
          <strong>Peso:</strong> {character.mass} kg
        </li>
      </ul>
    </div>
  );
}
