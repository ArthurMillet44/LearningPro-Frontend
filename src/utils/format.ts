/**
 * Utilitaires pour le formatage et la validation
 */

/**
 * Formate un numéro de téléphone
 * @param phone - Numéro à formater
 * @returns Numéro formaté
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+33 ${cleaned.slice(0, 1)} ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(
      7
    )}`;
  }
  return phone;
};

/**
 * Formate une adresse email
 * @param email - Email à formater
 * @returns Email normalisé
 */
export const normalizeEmail = (email: string): string => {
  return email.toLowerCase().trim();
};

/**
 * Capitalise la première lettre d'une chaîne
 * @param str - Chaîne à capitaliser
 * @returns Chaîne capitalisée
 */
export const capitalize = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Formate un nom complet
 * @param firstName - Prénom
 * @param lastName - Nom
 * @returns Nom formaté
 */
export const formatFullName = (firstName: string, lastName: string): string => {
  return `${capitalize(firstName)} ${capitalize(lastName)}`;
};
