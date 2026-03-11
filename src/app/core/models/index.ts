// ─────────────────────────────────────────────────────────────────────────────
// breed.model.ts
// Representa una raza de gato — espeja la entidad del backend
// ─────────────────────────────────────────────────────────────────────────────

export interface BreedWeight {
  imperial: string;
  metric:   string;
}

export interface Breed {
  id:             string;
  name:           string;
  origin:         string;
  description:    string;
  temperament:    string;
  lifeSpan:       string;
  weight:         BreedWeight;
  adaptability:   number;
  affectionLevel: number;
  childFriendly:  number;
  dogFriendly:    number;
  energyLevel:    number;
  intelligence:   number;
  indoor:         number;
  wikipediaUrl?:        string;
  referenceImageId?:    string;
}

// ─────────────────────────────────────────────────────────────────────────────
// cat-image.model.ts
// Representa una imagen de gato
// ─────────────────────────────────────────────────────────────────────────────

export interface CatImage {
  id:       string;
  url:      string;
  width:    number;
  height:   number;
  breedId?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// user.model.ts
// Representa el usuario autenticado
// ─────────────────────────────────────────────────────────────────────────────

export interface User {
  id:        string;
  username:  string;
  email:     string;
  firstName: string;
  lastName:  string;
}

export interface LoginRequest {
  email:    string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user:  User;
}

export interface RegisterRequest {
  username:  string;
  email:     string;
  password:  string;
  firstName: string;
  lastName:  string;
}

// ─────────────────────────────────────────────────────────────────────────────
// api-response.model.ts
// Estructura genérica de respuesta del backend
// ─────────────────────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data:    T;
  count?:  number;
}

export interface ApiError {
  success: boolean;
  error: {
    code:    string;
    message: string;
  };
}
