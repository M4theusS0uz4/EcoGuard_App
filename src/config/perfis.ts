// src/config/perfis.ts

export interface PerfilMapping {
  name: string; // O nome técnico (USER, INDUSTRY, etc.)
  displayName: string; // O nome que será exibido no front-end
}

// Mapeamento dos perfis técnicos para os nomes amigáveis no front-end
export const PERFIS_MAPPING: PerfilMapping[] = [
  { name: "USER", displayName: "Cidadão" },
  { name: "INDUSTRY", displayName: "Indústria" },
  { name: "PREFEITURA", displayName: "Prefeitura" },
  // Adicione outros perfis conforme necessário
];

/**
 * Função utilitária para buscar o nome de exibição de um perfil.
 * @param role O nome técnico do perfil (ex: "USER").
 * @returns O nome amigável (ex: "Cidadão") ou o próprio nome técnico se não for encontrado.
 */
export const getPerfilDisplayName = (role: string | undefined | null): string => {
  if (!role) {
    return "Não Definido";
  }
  const perfil = PERFIS_MAPPING.find(p => p.name === role);
  return perfil ? perfil.displayName : role;
};