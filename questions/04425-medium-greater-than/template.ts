export {};

type GreaterThan<T extends number, U extends number> = 
  `${T}` extends `${U}` ? false : 

  false;