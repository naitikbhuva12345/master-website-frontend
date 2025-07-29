import { FC } from 'react';

interface AiModelCardProps {
  name: string;
  description: string;
}

const AiModelCard: FC<AiModelCardProps> = ({ name, description }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="mt-2">{description}</p>
    </div>
  );
};

export default AiModelCard;
