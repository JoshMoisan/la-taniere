/**
 * Représente les informations de base d'un utilisateur.
 */
export interface userInfo {

  /** Prénom */
  name: string;

  /** Adresse e-mail */
  email?: string;

    /** Surnom (optionnel) */
  nickName: string;

  /** URL de l'avatar (optionnel) */
  avatarUrl?: string;

  /** Rôles de l'utilisateur (optionnel) */
  roles?: string[];

  /** Indique si le compte est actif (optionnel) */
  isActive?: boolean;

  /** Dates en format ISO (optionnel) */
  createdAt?: string;
  updatedAt?: string;
}

/** Crée un objet UserInfo par défaut (utile pour initialiser des formulaires) */
export const createDefaultUserInfo = (): userInfo => ({
  name: '',
  nickName: '',
  isActive: true
});
