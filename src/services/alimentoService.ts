import { Alimento } from "../models/Alimento";
import { dynamoDBService } from "./dynamoDBService";

export const fetchAlimentos = async (): Promise<Alimento[]> => {
  const items = await dynamoDBService.scanTable("Alimento");
  return items as Alimento[];
};

export const saveAlimento = async (alimento: Alimento): Promise<Alimento> => {
  if (alimento.alimentoId) {
    await dynamoDBService.putItem("Alimento", alimento);
    return alimento;
  }
  // Al crear, el ID se genera a partir del nombre: no sobrescribir un registro existente con el mismo ID
  const nuevoAlimento = {
    ...alimento,
    alimentoId: alimento.nombre
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9_]/g, ""),
  };
  await dynamoDBService.putItem("Alimento", nuevoAlimento, "attribute_not_exists(alimentoId)");
  return nuevoAlimento;
};

export const deleteAlimento = async (alimentoId: string): Promise<void> => {
  await dynamoDBService.deleteItem("Alimento", { alimentoId });
};
